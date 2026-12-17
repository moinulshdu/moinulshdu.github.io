---
title: "Set-up guide for PDF (pair distribution function) data analysis of nanocrystals"
summary: >-
  A step-by-step guide from 2D X-ray total-scattering images to a fitted pair
  distribution function for nanocrystal samples: installing Dioptas,
  PDFgetX3 and DiffPy-CMI on Windows or macOS, calibrating with CeO₂,
  making G(r), and fitting a whole series of atomistic cluster models.
thumbnail: ""        # optional picture for the box on the Learn page, e.g. "/images/links/pdf-analysis-setup-guide/thumbnail-PDF.png"
youtube: ""          # optional YouTube link; its preview picture is shown in the box
animation: ""        # optional short looping animation (.gif, .mp4 or .webm)
updated: 2026-12-17
order: 1
---

This guide takes 2D total-scattering images from the beamline to a fitted pair distribution function (PDF) for nanocrystal (NC) samples. It was written for small tetrahedral zincblende CdSe nanocrystals capped with oleate, but the workflow applies to any NC sample measured the same way.

**The guide has two parts:**

| Part | Who needs it | How often |
|---|---|---|
| **Part 1: Installation** | Anyone setting up a computer for the first time | Once per computer |
| **Part 2: Data analysis** | Everyone, for each new data set | Every data set |

If all four programs in Part 1 are already installed on your computer, go straight to [Part 2](#part-2).

**What you need before you start:** 2D scattering images (`.tif`) of
- the calibration standard (CeO₂),
- the sample (nanocrystals in solvent),
- the pure solvent, and any other background (e.g. empty capillary),

together with the metadata (header) files the beamline wrote for each image (`.tif.tiff`).

---

## Contents

- [How to read this guide](#how-to-read)
- [Part 1: Installation (one time)](#part-1)
  - [1.1 Dioptas](#s1-1)
  - [1.2 Miniconda (Python)](#s1-2)
  - [1.3 DiffPy-CMI](#s1-3)
  - [1.4 DiffPy example scripts](#s1-4)
  - [1.5 PDFgetX3](#s1-5)
  - [1.6 Practice run of PDFgetX3](#s1-6)
- [Part 2: Data analysis](#part-2)
  - [2.1 Folder layout for a new data set](#s2-1)
  - [2.2 Calibration (Dioptas)](#s2-2)
  - [2.3 Mask (Dioptas)](#s2-3)
  - [2.4 Integration to 1D (Dioptas)](#s2-4)
  - [2.5 Sample G(r) (PDFgetX3)](#s2-5)
  - [2.6 Calibrant G(r) (PDFgetX3)](#s2-6)
  - [2.7 Instrument resolution from CeO₂ (DiffPy)](#s2-7)
  - [2.8 Fit the nanocrystal models (DiffPy)](#s2-8)
- [Appendix A: Windows ↔ macOS command table](#appendix-a)
- [Appendix B: Troubleshooting](#appendix-b)
- [Appendix C: Worked example (CdSe MSNC)](#appendix-c)

---

## How to read this guide {#how-to-read}

### Where commands are typed

| | Windows | macOS |
|---|---|---|
| Command window | **Anaconda Prompt** (Start menu → search "Anaconda Prompt") | **Terminal** (Applications → Utilities → Terminal) |
| Text editor for config files and scripts | VS Code or Notepad | VS Code, or TextEdit in plain-text mode (**Format → Make Plain Text**) |

Type each command on its own line and press Enter. When a command is the **same on both systems** (all `conda`, `python`, `pip`, `cmi` and `pdfgetx3` commands), it is shown once. When it differs (changing folders, listing files), both versions are shown.

### The analysis folder, `<ROOT>`

All analysis folders sit under one main folder, written in this guide as **`<ROOT>`**. Replace it with your own path. It can be on a local drive or on a lab network drive, for example:

| | Example of `<ROOT>` |
|---|---|
| Windows | `Z:\Lab\Data\PDF analysis` (network drive) or `C:\Users\<you>\Documents\PDF analysis` |
| macOS | `/Volumes/<share>/Lab/Data/PDF analysis` (network drive) or `/Users/<you>/Documents/PDF analysis` |

On a Mac, connect a network drive in **Finder → Go → Connect to Server…** using the same server and share name that Windows shows next to the drive letter in File Explorer (for example `smb://<server>/<share>`). It then appears under `/Volumes/`. To get the exact path of any folder without typing it, **drag the folder from Finder into the Terminal window**: Terminal pastes its full path. On Windows, Shift + right-click a folder and choose **Copy as path**.

### Two rules for paths

1. **Use quotes.** Folder names often contain spaces (`PDF analysis`), so always put a path in double quotes: `"…"`.
2. **Windows only: use `cd /d`** to change to a folder on another drive. Anaconda Prompt starts on `C:`, and plain `cd` would change the folder but leave you on `C:`. macOS uses plain `cd`.

### What the boxes mean

> **What you should see:** the output that tells you a step worked.

---

## Part 1: Installation (one time) {#part-1}

| Software | What it does in this analysis | Cost |
|---|---|---|
| **Dioptas** | Turns the 2D scattering images into 1D patterns: intensity vs Q (or 2θ) | Free, open source |
| **Miniconda** | Installs Python and keeps each project's packages in its own "environment" | Free |
| **DiffPy-CMI** | Fits a structural model (e.g. an atomic cluster) to the measured PDF, G(r) | Free, open source |
| **PDFgetX3** | Turns the 1D patterns into the PDF, G(r), including background subtraction | Free for open academic research (license from Columbia University) |

The data flow is:

```
2D image (.tif) ──Dioptas──► 1D pattern (.xy) ──PDFgetX3──► G(r) (.gr) ──DiffPy-CMI──► fitted structure
```

### 1.1 Install Dioptas {#s1-1}

1. Go to the Dioptas releases page: <https://github.com/Dioptas/Dioptas/releases>
2. Download version **0.15.0** for your system. This guide is written for 0.15.0; menus differ in older versions.
   - **Windows:** `Dioptas_0.15.0_windows_x64-setup.exe`. Run it and accept the defaults.
   - **macOS:** the `Dioptas_0.15.0` `.dmg` file. Open it and drag Dioptas into Applications. If macOS refuses to open it the first time because it is from an unidentified developer, right-click (or Control-click) Dioptas in Applications and choose **Open**, then confirm.
3. Start Dioptas once to check that it opens. You'll see the **CALIB**, **MASK** and **INT** tabs on the left.

> **Network drives:** Dioptas 0.15.0 can't open images that are on a network drive (it reports `The request is not supported. (os error 50)`). Copy the image to a local folder (e.g. your Desktop) and open the copy. Part 2 reminds you where this matters.

### 1.2 Install Miniconda (Python) {#s1-2}

You need Python 3 through **conda**. Either the full Anaconda or the lighter Miniconda works; Miniconda is recommended. If you already have either one, don't install another.

#### Check whether conda is already installed

- **Windows:** type `Anaconda` in the Windows search box. If **Anaconda Prompt** appears, open it.
- **macOS:** open Terminal.

Then run:

```
conda info --base
```

> **What you should see:** a folder path, such as `C:\ProgramData\miniconda3`, `C:\Users\<you>\miniconda3` (Windows), or `/opt/miniconda3`, `/Users/<you>/miniconda3`, `/opt/anaconda3` (macOS). Any path means conda is installed, and you can go to 1.3.
>
> If Windows can't find Anaconda Prompt, or macOS says `conda: command not found`, install Miniconda as below.

#### Install Miniconda

1. Go to <https://www.anaconda.com/docs/getting-started/installation> and download **Miniconda**:
   - **Windows:** the Windows 64-bit installer.
   - **macOS:** the Apple Silicon (arm64) installer for M-series Macs, or the Intel (x86_64) installer for older Macs. (Apple menu → About This Mac shows "Chip: Apple M…" for Apple Silicon.)
2. Run the installer with the default options.
3. **Windows:** open **Anaconda Prompt** from the Start menu. **macOS:** quit Terminal completely and open it again.
4. The prompt should now start with `(base)`:
   ```
   (base) C:\Users\<you>>          (Windows)
   (base) <you>@<computer> ~ %     (macOS)
   ```
   On macOS, if `(base)` doesn't appear and `conda` is still not found, run `~/miniconda3/bin/conda init zsh` (adjust the path if you installed elsewhere), then quit and reopen Terminal.

> **Windows note:** don't use any old "Python" shortcut on the computer (some lab PCs have an old Python from instrument software). Always work in Anaconda Prompt.

### 1.3 Install DiffPy-CMI {#s1-3}

**Why DiffPy-CMI is needed:** the measured PDF, G(r), is a histogram of all interatomic distances in the sample. To learn the structure, you compute G(r) from a candidate model (here, a finite cluster of Cd and Se atoms) and refine the model's parameters until the calculated G(r) matches the measured one. DiffPy-CMI (Complex Modeling Infrastructure) does this. Its `DebyePDFGenerator` computes the PDF of a finite cluster atom by atom (via the Debye equation), which suits nanocrystals that are only a few nanometres across and are not well described by a repeating crystal lattice. DiffPy-CMI also refines the instrument resolution from the calibrant.

DiffPy-CMI is installed into its own conda **environment** called `diffpy.cmi_env`, so its packages don't clash with anything else on the computer. PDFgetX3 will be installed into the same environment in 1.5.

#### Create the environment

```
conda config --add channels conda-forge
```

```
conda create -n diffpy.cmi_env diffpy.cmi
```

- If it says `'conda-forge' already in 'channels' list, moving to the top`, that is fine.
- It may ask **"Do you accept the Terms of Service (ToS) for …? [(a)ccept/(r)eject/(v)iew]"**, possibly several times (once per channel). Type **`a`** and press Enter each time. `yes` or `y` are rejected at this prompt.
- When it asks **`Proceed ([y]/n)?`**, type **`y`**.
- The download and install take a few minutes.

> **What you should see at the end**
> ```
> Preparing transaction: done
> Verifying transaction: done
> Executing transaction: done
> #
> # To activate this environment, use
> #
> #     $ conda activate diffpy.cmi_env
> ```

#### Activate the environment

```
conda activate diffpy.cmi_env
```

> **What you should see:** the prompt changes from `(base)` to `(diffpy.cmi_env)`:
> ```
> (base) C:\Users\<you>>conda activate diffpy.cmi_env
> (diffpy.cmi_env) C:\Users\<you>>
> ```

**You must activate this environment every time you open a new Anaconda Prompt or Terminal window.** To leave it, type `conda deactivate`.

#### Check the install

```
python -c "import diffpy.cmi; print(diffpy.cmi.__version__)"
```

> **What you should see:** a version number, for example `3.2.0`. Any 3.x version is fine.
> If you get `ModuleNotFoundError`, the prompt probably still says `(base)`. Activate the environment and try again.

#### Add the plotting and documentation packs

```
cmi info packs
```

> **What you should see**
> ```
> Installed Packs:
>   core
>   pdf
> Available Packs:
>   docs
>   plotting
>   tests
> ```

The `pdf` pack (everything needed for PDF fitting) is already installed. Add `plotting` (needed for the fit figures) and `docs` (documentation):

```
cmi install plotting
```

```
cmi install docs
```

List the example scripts that come with DiffPy-CMI:

```
cmi info examples
```

> **What you should see**
> ```
> Examples:
>   core:
>    - debye-waller
>    - gaussianfit
>    - intensityfit
>    - linefit
>    - readme
>   pdf:
>    - ch03NiModelling
>    - ch05Fit2Phase
>    - ch06RefineCrystalStructureGen
>    - ch07StructuralPhaseTransitions
>    - ch08NPRefinement
>    - ch11ClusterXYZ
>    - nanoparticle-fit
> ```

The ones that matter for this analysis:

| Example | Why it matters |
|---|---|
| **`ch11ClusterXYZ`** | **Most important.** Fits a PDF from a finite cluster of atoms read from an XYZ file. Its `fitCdSeNP.py` is the template for the nanocrystal fit scripts (2.8). |
| `ch03NiModelling` | The gentlest introduction to how a fit is set up. Its `fitBulkNi.py` is the template for the CeO₂ calibrant fit (2.7). |
| `nanoparticle-fit`, `ch08NPRefinement` | Nanoparticle refinement with a periodic crystal structure and a particle-size envelope. Useful as comparison models (e.g. a spherical zincblende particle against a tetrahedral cluster). |

### 1.4 Copy and run the DiffPy examples {#s1-4}

The examples are copied into a folder **`0001-DiffPy-Examples`** in `<ROOT>`, so you can practice on them and look up the original scripts. If this folder already contains `pdf/ch11ClusterXYZ` and `pdf/ch03NiModelling`, skip to "Run the cluster example".

#### Copy the examples

Make sure `(diffpy.cmi_env)` is active, then go to the examples folder. Create it first (in File Explorer or Finder) if it doesn't exist.

**Windows**
```
cd /d "<ROOT>\0001-DiffPy-Examples"
```

**macOS**
```
cd "<ROOT>/0001-DiffPy-Examples"
```

Then (same on both):

```
cmi copy ch11ClusterXYZ
```

```
cmi copy ch03NiModelling
```

This creates a `pdf` sub-folder with both examples inside.

> If you see `WARNING: Example ... already exists at the specified target directory. Existing files were left unchanged`, the examples were already there. That's fine. Only add `--force` (e.g. `cmi copy ch11ClusterXYZ --force`) if you want to overwrite edited example files with fresh originals.

List what was copied:

**Windows:** `dir /s`  **macOS:** `ls -R`

> **What you should see** (main files):
> - `pdf/ch11ClusterXYZ/data/CdSe.gr`: a measured PDF, G(r), of a CdSe nanoparticle
> - `pdf/ch11ClusterXYZ/data/CdSe.xyz`: the atomic cluster model for it
> - `pdf/ch11ClusterXYZ/solutions/diffpy-cmi/fitCdSeNP.py`: the finished cluster-fitting script
> - `pdf/ch03NiModelling/data/Ni.gr`, `Ni.cif` and `pdf/ch03NiModelling/solutions/diffpy-cmi/fitBulkNi.py`: the bulk Ni example

#### Run the cluster example

This confirms that DiffPy-CMI and its plotting work. Don't edit the example files; always edit copies.

**Windows**
```
cd /d "<ROOT>\0001-DiffPy-Examples\pdf\ch11ClusterXYZ\solutions\diffpy-cmi"
```

**macOS**
```
cd "<ROOT>/0001-DiffPy-Examples/pdf/ch11ClusterXYZ/solutions/diffpy-cmi"
```

Then:

```
python fitCdSeNP.py
```

> **What you should see:** fit progress printed in the window, a results table, and a figure of G (Å⁻²) against r (Å) with the observed data, the calculated PDF and the difference curve. If this runs, the DiffPy setup is confirmed.

To look at the example cluster file:

**Windows:** `more ..\..\data\CdSe.xyz` (Space to page, `q` to quit)  **macOS:** `less ../../data/CdSe.xyz` (`q` to quit)

- Line 1 is the number of atoms (**91**), line 2 is the name (**Cd56Se35**), and each following line is `element x y z` in Å.
- Cd₅₆Se₃₅ is a Cd-terminated zincblende tetrahedron with 6 Cd per edge. The XYZ models for your own samples have the same format.

### 1.5 Install PDFgetX3 {#s1-5}

**Why PDFgetX3 is needed:** the 1D pattern from Dioptas still contains scattering from the solvent and container, and it is in reciprocal space (vs Q). PDFgetX3 subtracts the background, normalizes the data to the sample's composition, applies a polynomial correction (instead of modelling every correction, such as Compton scattering, explicitly), and Fourier-transforms the result into the real-space PDF, G(r). G(r) is what DiffPy fits. PDFgetX3 also has an interactive mode with sliders, so you can see how each setting (background scale, Q-range) changes G(r).

#### Get the license and the files

1. Go to <https://inventions.techventures.columbia.edu/products/pdfgetx3-n3-s3-free-academic> (or search "pdfgetx3 download").
2. Sign in, or sign up and confirm the account with your university email.
3. Order the free academic license with your university email and wait for the approval email.
4. Download the zip file. It is licensed to you; don't share it. Use without a valid license is prohibited. If you're unsure of your license status, `INSTRUCTIONS.txt` (inside the zip) says to contact Prof. Simon Billinge (Columbia) before installing.
5. Make a folder **`0002-PDFgetX3`** next to `0001-DiffPy-Examples` and extract the zip into it, so the files end up in:

   ```
   <ROOT>/0002-PDFgetX3/pdfgetx-2.4.0-wheels
   ```

That folder holds the **wheel files** (`.whl`), one per operating system and Python version, and the official **`INSTRUCTIONS.txt`**. The steps below follow `INSTRUCTIONS.txt`, with one difference: PDFgetX3 goes into the existing **`diffpy.cmi_env`** instead of a new environment, so PDFgetX3 and the DiffPy fits run from one environment.

The wheels are named `diffpy_pdfgetx-<version>-cpXXX-cpXXX-<platform>.whl` (note the **underscore** in `diffpy_pdfgetx`). `cpXXX` is the Python version (`cp313` = Python 3.13), and the platform is `win_amd64` (Windows) or contains `macosx` (macOS).

#### Check your Python version and the available wheels

With `(diffpy.cmi_env)` active:

```
python --version
```

> **What you should see:** your Python version, e.g. `Python 3.13.x`.

Go to the wheel folder and list the wheels for your system:

**Windows**
```
cd /d "<ROOT>\0002-PDFgetX3\pdfgetx-2.4.0-wheels"
```
```
dir *win_amd64.whl
```

**macOS**
```
cd "<ROOT>/0002-PDFgetX3/pdfgetx-2.4.0-wheels"
```
```
uname -m
```
```
ls *macosx*.whl
```

(`uname -m` prints `arm64` on Apple Silicon or `x86_64` on Intel.)

> **What you should see:** a list of wheels. There must be one whose `cpXXX` tag matches your Python (`cp313` for 3.13, `cp312` for 3.12, …) and whose platform matches your computer (`win_amd64` on Windows; on macOS, `arm64` or `x86_64` as printed by `uname -m`, or `universal2`, which covers both). If there isn't one, stop: PDFgetX3 2.4.0 doesn't support that Python version, and it would need its own environment with a supported Python.

#### Install

Still in the wheel folder, with `(diffpy.cmi_env)` active. First IPython, which PDFgetX3 uses for its interactive plotting session:

```
conda install ipython
```

> **What you should see:** `All requested packages already installed.` (or it installs it; answer `y` if asked).

Then install PDFgetX3 with the command from `INSTRUCTIONS.txt`:

```
python -m pip install --find-links=. -U diffpy_pdfgetx
```

- `--find-links=.` tells pip to look for the wheels in the current folder (`.`), so **run it from inside `pdfgetx-2.4.0-wheels`**.
- pip picks the wheel that matches your Python and system by itself.
- `-U` upgrades an older PDFgetX3 if one is already installed.
- `python -m pip` (instead of plain `pip`) makes sure it goes into the active `diffpy.cmi_env`.

If installing from a network drive gives a permission or path error, copy the whole `pdfgetx-2.4.0-wheels` folder to your Desktop, change into the copy, and run the same command there.

#### Check the install

```
pdfgetx3 -h
```

```
python -m pip show diffpy_pdfgetx
```

> **What you should see:** `pdfgetx3 -h` prints the help and a list of options. `pip show` prints `Name: diffpy_pdfgetx`, `Version: 2.4.0`, and a `Location:` inside the `diffpy.cmi_env` environment.

To open the full PDFgetX3 manual in your browser (useful as a reference for Part 2):

```
pdfgetx3 --manual
```

> **Notes:**
> - The older PDFgetX3 tutorial lists `python -m diffpy.pdfgetx.tests.run` as a check. The 2.4.0 wheels don't include those tests, so it gives `No module named 'diffpy.pdfgetx.tests'`. That's expected and not an install problem. The practice run in 1.6 is the real test.
> - The PDFgetX3 tutorial says DiffPy-CMI isn't available on Windows. That is out of date; ignore it.

### 1.6 Practice run of PDFgetX3 {#s1-6}

This uses the nickel example that comes with PDFgetX3. It confirms the install and teaches the interactive tuning you'll use in Part 2.

Make a scratch folder **`0003-PDFgetX3-Examples`** in `<ROOT>` and go there:

**Windows**
```
mkdir "<ROOT>\0003-PDFgetX3-Examples"
cd /d "<ROOT>\0003-PDFgetX3-Examples"
```

**macOS**
```
mkdir "<ROOT>/0003-PDFgetX3-Examples"
cd "<ROOT>/0003-PDFgetX3-Examples"
```

Then:

```
pdfgetx3 --list-examples
```
```
pdfgetx3 --example Ni
```
```
cd Ni
```
```
pdfgetx3 ni300mesh_300k_nor_1-5.chi
```
```
plotdata ni300mesh_300k_nor_1-5.gr
```

- The first `pdfgetx3` run prints nothing and writes a `.gr` file. That's normal.
- `plotdata` opens a plot of G(r) and leaves you at an interactive Python prompt, `In [1]:`.

#### Two kinds of prompt

| Prompt | What it is | What you type there |
|---|---|---|
| `(diffpy.cmi_env) …>` (Windows) or `(diffpy.cmi_env) … %` (macOS) | Anaconda Prompt / Terminal | `cd`, `conda`, `python`, `pdfgetx3`, `cmi` commands |
| `In [1]:` | Python (IPython) session opened by `plotdata` or `pdfgetx3 --plot` | `tuneconfig()`, `plot(...)`, `processfiles(...)`, `exit()` |

Typing a `pdfgetx3 ...` command at the `In [1]:` prompt gives `SyntaxError`. Type `exit()` first to get back to the command window.

#### Try the interactive tuning

```
exit()
```

```
pdfgetx3 --verbose=info --plot=fq,gr ni300mesh_300k_nor_1-5.chi
```

At the `In [1]:` prompt:

```
tuneconfig()
```

A window with sliders for `qmin`, `qmax`, `qmaxinst` and `rpoly` (and `bgscale` when a background is set) opens. Move them and watch G(r) change. Close the slider window when done, then type `exit()`.

**Installation is complete.**

---

## Part 2: Data analysis {#part-2}

Do this part for every new data set. Each data set gets its own folder, so the raw data, intermediate files, scripts and results stay together.

### 2.1 Set up the folder for a new data set {#s2-1}

Create a folder in `<ROOT>` named by date and sample, for example `20261106 - CdSe MSNC`, with this layout:

```
<ROOT>/
├── 0001-DiffPy-Examples/          (DiffPy examples, from 1.4)
├── 0002-PDFgetX3/                 (PDFgetX3 wheels, from 1.5)
├── 0003-PDFgetX3-Examples/        (PDFgetX3 practice, from 1.6)
└── <YYYYMMDD - sample name>/      (one folder per data set)
    ├── data/
    │   ├── raw_tif/      2D images (.tif) and their header files (.tif.tiff) from the beamline; never edit these
    │   ├── calibration/  CeO2 calibration (.poni) and mask (.mask) from Dioptas
    │   ├── iq/           1D patterns, Q vs intensity (.xy), from Dioptas, plus the pdfgetx3 .cfg files
    │   ├── itwotheta/    1D patterns, 2θ vs intensity (.xy), from Dioptas, plus the pdfgetx3 .cfg files
    │   └── gr/           G(r) files (.gr) made by PDFgetX3
    ├── models/           structure files: .cif (calibrant, bulk phases) and .xyz (candidate cluster models)
    ├── scripts/          DiffPy fitting scripts for the calibrant and the sample
    ├── results/          fit results, made by the scripts: one sub-folder per .gr file (see 2.7, 2.8)
    └── figures/          other figures, e.g. pictures of the model structures
```

- You only need **one** of `iq` and `itwotheta`: pick the x-axis unit you'll export from Dioptas (2.4). Q is recommended because it needs no wavelength in PDFgetX3.
- Copy the beamline images and their header files into `data/raw_tif`.
- Copy `CeO2.cif` and the `.xyz` cluster models into `models` (see [2.8](#s2-8) for making the models).
- Copy the three fitting scripts into `scripts` from a previous data set's folder: `fit_CeO2_calibrant.py`, `fit_CdSe_MSC.py` and `fit_CdSe_MSC_with_series_struct.py`.

In the steps below, **`<DATASET>`** means this folder, e.g. `<ROOT>\20261106 - CdSe MSNC` on Windows.

#### Values to read from the header files first

Open the CeO₂ header file (e.g. `CeO2_d300-00000.tif.tiff`) in a text editor and note:

| Quantity | Header line(s) | Example (Appendix C) |
|---|---|---|
| Pixel size | `detectorXPixelSize`, `detectorYPixelSize` (µm) | 200 × 200 µm |
| Detector size | image width × height (pixels) | 2048 × 2048 |
| Wavelength | `Wavelength` (Å) | 0.20990 Å |
| Sample–detector distance (starting guess) | `Distance` (mm) | 203.5 mm |
| Polarization factor | `Polarization` | 0.99 |
| Beam centre (starting guess) | `centerX`, `centerY` (pixels) | 1034.889, 1014.891 |
| Detector tilt | `detectorTilt`, `implementTilt` | 0, false → no tilt |
| Number of summed frames | `summedExposures` (in each image's header) | 1200 (sample, solvent) |
| Largest pixel value | `maximumValue` | 78,642,000 |

The distance and beam centre are only starting values; the calibration (2.2) refines them.

> **Before you start in Dioptas:** Dioptas 0.15.0 can't open images from a network drive. Copy the `.tif` images you need (CeO₂, sample, solvent) to a local folder, e.g. your Desktop, and open them from there. Save everything Dioptas makes (`.poni`, `.mask`, `.xy`) straight into `<DATASET>`. Delete the local copies when you're done; the originals stay in `data/raw_tif`.

### 2.2 Calibrate the detector with CeO2 (Dioptas) {#s2-2}

The calibration finds the exact beam centre and sample–detector distance from the CeO₂ rings, whose positions are known precisely. Every Q value in your data depends on it: a 1 % error in the distance shifts every Q by about 1 %, which would move a 2.63 Å bond to about 2.66 Å.

![Dioptas 0.15.0, CALIB tab, with the CeO₂ image loaded and the calibrant rings fitted]({{ '/images/links/pdf-analysis-setup-guide/Screenshot-Dioptas-0.15.0-Calib.png' | relative_url }})

1. Open Dioptas and click the **CALIB** tab.
2. Click **Open detector image** and choose the local copy of the CeO₂ image (e.g. `CeO2_d300-00000.tif`). You should see concentric rings with the dark beamstop shadow in the middle.
3. **Detector:** choose **Custom**. **Calibrant:** choose **CeO2** (or whatever calibrant you have). Type the pixel width and height from the calibrant's header file `.tif.tiff` (e.g. `detectorXPixelSize=200`, `detectorYPixelSize=200`), and **press Enter after each value**. Otherwise Dioptas keeps its placeholder of **79 µm**. Leave **Distortion: None**.
   - Sign that the pixel size wasn't applied: after you click **Apply geometry** in step 6, the beam centre jumps to about 0.4 × the value you typed (e.g. 1034.9 → 408.8, which is 1034.9 × 79/200).
4. At the bottom right, click **Enter Manually**.
5. Select the **FIT2D** tab below it and enter the header values: Distance, Wavelength, Polarization, Center X, Center Y, Rotation = 0, Tilt = 0, and the pixel width and height from the header file.
6. Click **Apply geometry**. Dioptas integrates the image and draws the expected CeO₂ ring positions as **red rings** over the image.
7. Click **Refine**. If the red rings are far off the measured rings, change Center X and Center Y a little until the red rings sit on **all** the measured rings, inner and outer. Zoom with the mouse wheel to check.
   - **Center Y is counted from the opposite edge** of the image in the FIT2D panel compared with the beamline header. Try (image height − header Center Y) if the rings won't line up: for a 2048-pixel detector and a header value of 1014.9, that is about 1033.
   - Typical changes: centre by a pixel or so, distance by about 1 %.
8. **Refine precisely.** Hand alignment isn't precise enough for PDF. Click **Refine** and **Auto-calibrate**, and repeat both until the red rings sit on **all** the measured rings:
   - keep the **wavelength fixed** (unchecked);
   - refine **distance and centre**; keep tilt at 0 unless the rings clearly need it;
   - check that every ring, including the high-angle ones, sits on its red line;
   - in the **cake view** (2θ against azimuth), every ring should be a straight vertical line. If it wiggles, the centre is still off.
9. Click **Save Calibration** and save it as `CeO2_calibration.poni` in `<DATASET>/data/calibration`.

You calibrate **once per data set**. The calibration stays active for every image you load in the same Dioptas session. If you close Dioptas, use **Load Calibration** to bring it back.

> **Tip:** a `.poni` file is plain text. Open it in a text editor to read the final values. Distance, pixel size and wavelength are stored **in metres** there (e.g. `Distance: 0.2055` = 205.5 mm).

### 2.3 Make the mask (Dioptas) {#s2-3}

The mask removes pixels that don't carry real sample scattering: the beamstop and its arm, the detector edges and dead lines, and saturated pixels. Make it on the **CeO₂ image** that is still loaded from 2.2. The same mask is then used for every image of the data set (sample, solvent and CeO₂).

![Dioptas 0.15.0, MASK tab, with the beamstop and its arm masked (red)]({{ '/images/links/pdf-analysis-setup-guide/Screenshot-Dioptas-0.15.0-Mask.png' | relative_url }})

1. With the CeO₂ image still loaded, click the **MASK** tab.
2. **Beamstop disk.** Zoom in with the mouse wheel. Select **Circle** (top right), click once at the centre of the dark disk and drag until the whole disk, plus a margin of about 10 pixels, is red.
3. **Beamstop arm.** Select **Polygon** and click around the arm's shadow to cover it completely. Close the polygon on the first point.
4. **Detector edges** and any dead lines: cover them with **Rectangle** or **Polygon**.
5. **Saturated pixels.** Set **Above Threshold** to a value just below the largest possible pixel value of the **sample** images, and apply it.
   - The largest possible value is 65,535 (the 16-bit limit of one frame) × `summedExposures`. For sample images with 1200 summed frames that is 65,535 × 1200 = 78,642,000, so use **78,000,000**.
   - The threshold is set for the sample because the mask is applied to the sample too. The CeO₂ image usually has fewer summed frames (e.g. 65,535 × 100 = 6,553,500), so this threshold won't catch its saturated pixels. That is acceptable for the calibrant, whose Bragg peaks dominate.
6. Click **Save Mask** and save it as e.g. `<sample>_mask.mask` in `<DATASET>/data/calibration`.

### 2.4 Integrate the images to 1D (Dioptas) {#s2-4}

Integration averages the intensity around each ring, turning each 2D image into a 1D pattern of intensity vs Q (or 2θ).

![Dioptas 0.15.0, INT tab, with an integrated 1D pattern]({{ '/images/links/pdf-analysis-setup-guide/Screenshot-Dioptas-0.15.0-Int.png' | relative_url }})

1. Click the **INT** tab. Make sure the calibration is loaded (2.2) and the **mask** box at the lower left is ticked.
2. In the **PATTERN** tab, set the file type to **.xy** (a plain two-column text file).
3. Choose the x-axis unit with the **Q** or **2θ** button. **Use the same unit for every file of the data set.** Q files go to `data/iq`, 2θ files to `data/itwotheta`.
4. In the **IMAGE** tab, load the local copy of the **sample** image. The 1D pattern appears. Click **Save Pattern** and save it with the image's name (e.g. `MSNC435_Hexane_d300-00000.xy`) into `<DATASET>/data/iq` (or `data/itwotheta`).
5. Load the **pure solvent** image, change nothing else, and save its pattern in the same folder (e.g. `Hexane_d300-00000.xy`).
6. Load the **CeO₂** image and save its pattern in the same folder (e.g. `CeO2_d300-00000.xy`). It's needed in 2.6.

> **Sanity check on the sample pattern:** broad nanocrystal features (for CdSe, near Q ≈ 1.8 and 2.9 Å⁻¹) on top of the solvent's broad halo. A pattern that looks like pure noise means the calibration or mask isn't applied.

### 2.5 Make the sample G(r) (PDFgetX3) {#s2-5}

#### Create the configuration file

PDFgetX3 reads its settings from a file called `pdfgetx3.cfg` in the folder where you run it. Create one in `data/iq` (or `data/itwotheta`):

**Windows**
```
conda activate diffpy.cmi_env
```
```
cd /d "<DATASET>\data\iq"
```
```
pdfgetx3 --createconfig=pdfgetx3.cfg
```

**macOS**
```
conda activate diffpy.cmi_env
```
```
cd "<DATASET>/data/iq"
```
```
pdfgetx3 --createconfig=pdfgetx3.cfg
```

(Or copy `pdfgetx3.cfg` from a previous data set and adjust it.)

#### Edit the configuration file

Open `pdfgetx3.cfg` in a text editor.

**How the file works**

- Lines starting with `##` are explanations. Leave them alone.
- Lines starting with a **single `#`** are switched **off** (ignored). To switch a setting on, delete that one `#`, so the line starts with the setting name.
- Lines with no `#` are active.
- Only edit the lines under `[DEFAULT]`. Ignore the custom sections at the bottom (`#[nacl]`, `#[silicon]`).

**Edit these lines** (in the order they appear in the file):

| Line in the template | Change it to | Why |
|---|---|---|
| `dataformat = ...` | `QA` for Q in Å⁻¹ (`data/iq`); `twotheta` for 2θ in degrees (`data/itwotheta`) | must match the x-column of your `.xy` files |
| `backgroundfile = ...` | the solvent pattern, e.g. `backgroundfile = Hexane_d300-00000.xy` | solvent background to subtract |
| `#bgscale = 1` | `bgscale = 1.0` (**remove `#`**) | background scale; tuned below |
| `datapath =` | leave **empty** | only needed if the `.xy` files are in another folder |
| `output =` | leave **empty** | writes the output next to the input, named `<input>.gr` etc. |
| `outputtype = ...` | `outputtype = gr` (or keep `iq,fq,gr` if you want the intermediate files too) | file types to write (the template spells it `outputtype`; PDFgetX3 reads it as `outputtypes`) |
| `mode = xray` | keep | X-ray data |
| `#wavelength = ...` | **keep `#`** for `QA`; for `twotheta`, remove `#` and give the wavelength, e.g. `wavelength = 0.2099` | needed only for 2θ data |
| `composition = ...` | the sample's composition, e.g. `composition = CdSe` (no `#`) | required; use proper upper/lower case for element symbols |
| `rpoly = 0.9` | keep for now | tuned below |
| `#qmaxinst = 22.0` | `qmaxinst = 22.0` (**remove `#`**; value: see "Choosing qmaxinst and qmax") | highest Q with usable data |
| `#qmin = 1.0` | `qmin = 1.0` (**remove `#`**) | lower Q cutoff of the transform |
| `#qmax = 20.0` | `qmax = 20.0` (**remove `#`**); `qmax` must be ≤ `qmaxinst` | upper Q cutoff of the transform |
| `rmin`, `rmax`, `rstep` | `0.0`, `50.0`, `0.01` | r-grid of G(r) (rmax well beyond the particle size) |

Leave everything else unchanged, including `#inputfile`, `#force`, `#plot`, `#interact` and `#verbose`: these are given on the command line instead.

After editing, the active part of the file should read (example for CdSe in hexane, Q data):

```
[DEFAULT]
dataformat = QA
backgroundfile = Hexane_d300-00000.xy
datapath =
bgscale = 1.0
output =
outputtype = gr
mode = xray
composition = CdSe
rpoly = 0.9
qmaxinst = 22.0
qmin = 1.0
qmax = 20.0
rmin = 0.0
rmax = 50.0
rstep = 0.01
```

Save the file, keeping the name `pdfgetx3.cfg`, in the same folder as the `.xy` files.

#### Choosing qmaxinst and qmax

- **`qmaxinst`** is the highest Q at which the measured data can still be trusted. **`qmax`** is where the data are cut off for the Fourier transform. `qmax` can never be larger than `qmaxinst`.
- **The detector edge sets the starting value of `qmaxinst`.** Complete rings are recorded only out to the nearest edge of the detector; beyond that, only the corners contribute, with far fewer pixels and more noise. The Q at the nearest edge is

  Q = 4π sin(θ) / λ, with 2θ = arctan(r_edge / D),

  where r_edge is the distance from the beam centre to the nearest detector edge (pixels × pixel size) and D is the calibrated distance. Set `qmaxinst` just below it. (Example in Appendix C: nearest edge ≈ 22.7 Å⁻¹, corner ≈ 27.6 Å⁻¹, so `qmaxinst = 22`.)
- **`qmax` is a trade-off.** Higher `qmax` gives sharper G(r) peaks (resolution in r ≈ π/qmax, about 0.16 Å at qmax = 20) but adds noise from the weak high-Q data, seen as spiky ripples in G(r), including below the first bond distance, where G(r) should be a smooth line. Lower `qmax` gives cleaner but broader peaks, with termination ripples beside sharp peaks (spacing ≈ 2π/qmax). Small nanocrystals have broad peaks anyway, so qmax ≈ 18–22 Å⁻¹ is usually the useful range.
- **Decide by comparing.** In the tuning session below, try qmax = 18, 20 and 22 (≤ qmaxinst). A feature that stays the same at all three is real; one that moves or appears as you change qmax is an artifact. Choose the highest qmax that doesn't add visible noise.
- **Write the chosen values down.** The same `qmin` and `qmax` must be used for the CeO₂ G(r) (2.6) and in every DiffPy fitting script (2.7, 2.8).

#### Run PDFgetX3 and tune the settings

```
pdfgetx3 --verbose=info --plot=fq,gr MSNC435_Hexane_d300-00000.xy
```

(Use your own sample file name.)

1. **Check that the settings were read.** In the printout, under `parsing config file section [DEFAULT]`, there should be a `set config.<name> = ...` line for each setting, e.g. `set config.composition = CdSe`, `set config.qmin = 1.0`, `set config.qmax = 20.0`, `set config.qmaxinst = 22.0`. A setting missing there is still switched off (has a `#`) or misspelled, and PDFgetX3 uses its default (qmin = 0, qmax = the end of the data).
2. Plots of F(Q) and G(r) open, and you get an `In [1]:` prompt. To look at the raw intensity:
   ```
   clf()
   plot(iq[0], iq[1])
   ```
   Find where the data become pure noise at high Q, and keep `qmaxinst` below that.
3. Type `tuneconfig()` to open the sliders for `bgscale`, `qmin`, `qmax`, `qmaxinst` and `rpoly`.
4. Adjust **`bgscale`** until the solvent features are gone and G(r) below the first bond distance (about 2 Å for CdSe) is a smooth straight line. Start near 1.0 when the sample and solvent were measured with the same exposure.
5. Keep **`rpoly`** well below the shortest bond (2.63 Å for Cd–Se). It is roughly the shortest r at which G(r) can be trusted.
6. Check the peak positions. For zincblende CdSe, the first peaks are near **2.63 Å** (Cd–Se) and **4.30 Å** (Cd–Cd / Se–Se).
7. Close the slider window (**Done**), then set the final values and write the files, e.g.:
   ```
   config.bgscale = 1.05
   processfiles(force=True)
   ```
   Type each command on one line (on Windows the `\` line continuation from the tutorial doesn't work).
8. Type `exit()`. Move the `.gr` file (e.g. `MSNC435_Hexane_d300-00000.gr`) to `data/gr`. You may rename it, e.g. `MSNC435_hexane_sub.gr`. Its name (without `.gr`) becomes the name of its results folder in 2.8.
9. Keep a copy of the settings for this sample: copy `pdfgetx3.cfg` and rename the copy, e.g. `pdfgetx3.cfg.MSNC435_hexane`.

The header of each `.gr` file stores every setting used, so the calculation can be repeated exactly with `pdfgetx3 -c <file>.gr`.

### 2.6 Make the CeO2 G(r) (PDFgetX3) {#s2-6}

The CeO₂ G(r) is used in 2.7 to measure the instrument resolution. Keep the sample's settings, except that the composition is `CeO2` and there is no solvent background. Use a separate configuration file so the sample settings stay untouched.

Save this as **`pdfgetx3_CeO2.cfg`** in the same folder as the `.xy` files, with `qmaxinst`, `qmin` and `qmax` changed to **exactly the sample's values** (and `dataformat`, `wavelength` as for the sample):

```
[DEFAULT]
dataformat = QA
backgroundfile =
bgscale = 0
datapath =
output =
outputtype = gr
mode = xray
composition = CeO2
rpoly = 0.9
qmaxinst = 22.0
qmin = 1.0
qmax = 20.0
rmin = 0.0
rmax = 50.0
rstep = 0.01
```

The `backgroundfile =` line must be there with nothing after it. PDFgetX3 still reads the default `pdfgetx3.cfg` in that folder first, so without this empty line the solvent background would carry over into the CeO₂ run.

Run it from the same folder:

```
pdfgetx3 -c pdfgetx3_CeO2.cfg --verbose=info --plot=fq,gr CeO2_d300-00000.xy
```

> **What you should see:** in the printout, `set config.composition = CeO2`, and `set config._backgroundfiles = []` **after** the line that loads `pdfgetx3_CeO2.cfg`. In the plot, sharp, well-separated peaks continuing to high r: the first Ce–O peak near 2.34 Å and the first Ce–Ce peak near 3.83 Å, and a smooth line below about 2 Å.

Don't tune `qmax` on the CeO₂: keep the sample's values even if the CeO₂ data would allow higher. Type `processfiles(force=True)`, then `exit()`. Move `CeO2_d300-00000.gr` to `data/gr`; keep its name.

### 2.7 Get Qdamp and Qbroad from CeO2 (DiffPy) {#s2-7}

**Why:** the instrument has finite resolution in Q, which damps the PDF with increasing r (`Qdamp`) and broadens its peaks (`Qbroad`). If these aren't fixed from a well-crystallized standard first, the nanocrystal fit wrongly attributes the instrument's effects to particle size and disorder.

#### How the fitting scripts are marked

All three fitting scripts started as copies of the official DiffPy-CMI examples (1.4) and keep their structure. Comments at the end of a line tell you what was changed:

| Mark | Meaning |
|---|---|
| `# EDIT_ME` | A value you may need to change for a new data set, calibrant, sample or model. The comment says where the value comes from. **Search the script for `EDIT_ME`** to find them all. |
| `# ADDED` | A line that isn't in the original example. |
| `# EDITED` | A line of the original example that was changed. |

Each script also starts with a description: where it came from, the folders it uses, and how to run it. All paths are relative to the script, so the scripts run unchanged from a network drive or a local drive, on Windows or macOS.

#### The script: `fit_CeO2_calibrant.py`

A copy of `ch03NiModelling/solutions/diffpy-cmi/fitBulkNi.py`, set up for CeO₂ (space group Fm-3m, a = 5.4116 Å; `models/CeO2.cif`). Check its `EDIT_ME` lines:

| Setting | Set it to | Where the value comes from |
|---|---|---|
| `GR_NAME` | `CeO2_d300-00000.gr` | your CeO₂ G(r) in `data/gr` (2.6) |
| `CIF_NAME` | `CeO2.cif` | the calibrant structure in `models` |
| `QMAX`, `QMIN` | e.g. `20`, `1.0` | **exactly** the `qmax`, `qmin` used for the `.gr`; they are written in its header |
| `PDF_RMIN`, `PDF_RMAX` | e.g. `1.5`, `50` | fit range in Å: just below the first peak, up to the end of the `.gr` |
| `CUBICLAT_I` | `5.41` | `_cell_length_a` in the `.cif` |
| `SCALE_I`, `UISO_I`, `DELTA2_I`, `QDAMP_I`, `QBROAD_I` | keep | starting values only; all are refined |

#### Run it

**Windows**
```
conda activate diffpy.cmi_env
cd /d "<DATASET>\scripts"
python fit_CeO2_calibrant.py
```

**macOS**
```
conda activate diffpy.cmi_env
cd "<DATASET>/scripts"
python fit_CeO2_calibrant.py
```

It takes a few minutes. The fit progress is printed, then a table of refined values, and a plot window opens (close it to end the script).

> **What you should see in `results/CeO2_d300-00000/`:**
> - `CeO2.fit`: r, measured G(r), calculated G(r) and difference
> - `CeO2.res`: refined values, their uncertainties and `Rw`
> - `CeO2.png`: plot of the fit (600 dpi), titled `CeO2_d300-00000 - CeO2`
>
> Running the script again overwrites these three files.

#### Check the result

| Check | Expected | If not |
|---|---|---|
| `Rw` | about 0.1 or below | inspect the fit figure; check the CeO₂ G(r) |
| Lattice parameter (`fcc_Lat`) | close to 5.41 Å | off by more than ~0.01 Å suggests the calibration distance is slightly wrong (every Q is off by the same fraction) |
| `Calib_Qdamp` | a few hundredths (e.g. 0.03–0.04) | below 0.005 or above 0.1 is a warning sign |
| `Calib_Qbroad` | small, positive | it correlates with Qdamp and the Ce Uiso; if it comes out near zero or negative, fix it at 0 and rerun |

Notes on the printout:
- `Chi2 and Reduced Chi2 invalid` and `Uncertainties invalid` appear because G(r) has no proper error bars. This is expected. Judge the fit by `Rw` and by the difference curve.
- Qbroad is the least certain value because it trades off against Qdamp and the thermal parameters. Use it, but don't treat it as exact.

**Copy `Calib_Qdamp` and `Calib_Qbroad` from `CeO2.res`.** They go into `QDAMP_I` and `QBROAD_I` of the nanocrystal scripts (2.8), where they stay fixed.

### 2.8 Fit the nanocrystal models (DiffPy) {#s2-8}

#### The models

Particle **size and shape are fixed** by each `.xyz` model, so they are tested by fitting several models (e.g. tetrahedra with N = 6–10 Cd per edge, a sphere, a cube) and comparing them. A series of models can be made in one go with [Nanocrystal Builder]({{ '/apps/nanocrystal-builder/' | relative_url }}) (desktop or [web app](https://moinulshdu.github.io/NanocrystalBuilder/)): choose the crystal structure (`.cif`), the shape and a size range, and save the series as `.xyz` files into `<DATASET>/models`.

#### Two scripts

Both are copies of `ch11ClusterXYZ/solutions/diffpy-cmi/fitCdSeNP.py` with the same fit:

| Script | Use it for |
|---|---|
| `fit_CdSe_MSC.py` | **one** model at a time (`XYZ_NAME`); its fit window opens at the end |
| `fit_CdSe_MSC_with_series_struct.py` | **every** model in a folder in one run, plus a summary table of all of them. Can also fit one model: set `XYZ_NAME` |

#### Settings (`EDIT_ME` lines)

| Setting | Example | Where the value comes from |
|---|---|---|
| `GR_NAME` | `MSNC435_hexane_sub.gr` | your sample G(r) in `data/gr` (2.5); also names the results folder |
| `XYZ_NAME` | `tetra_N8_Cd120Se84.xyz` (single script); `""` (series script) | one model in `models`. In the series script, `""` means "fit the whole series" |
| `XYZ_FOLDER`, `XYZ_PATTERN` | `MPATH`, `"*.xyz"` | series script only: where the models are and which to fit, e.g. `"tetra_*.xyz"` for the tetrahedra only |
| `MODEL_LATTICE_A` | `6.077` | series script only: `_cell_length_a` of the `.cif` the models were built from; used for the refined lattice constant in the summary |
| `QMAX`, `QMIN` | `20`, `1.0` | **exactly** the `qmax`, `qmin` used for the `.gr` (its header) |
| `PDF_RMIN`, `PDF_RMAX` | `2.0`, `35` | just below the first peak; about the particle diameter, where G(r) dies out |
| `QDAMP_I`, `QBROAD_I` | from `CeO2.res` | `Calib_Qdamp`, `Calib_Qbroad` from 2.7 (fixed in this fit) |
| `SCALE_I`, `UISO_Cd_I`, `UISO_Se_I`, `DELTA2_I`, `ZOOMSCALE_I` | `0.1`, `0.01`, `0.01`, `5`, `1.0` | starting values only; all are refined |
| `"Cd"`, `"Se"` in the thermal-parameter block | | the two elements of your material (change for e.g. ZnS or InP) |

#### What the scripts refine

- `zoomscale`: isotropic expansion of the cluster (1.0 = unchanged);
- `s1`: scale factor;
- `Cd_Uiso`, `Se_Uiso`: one thermal displacement parameter per element;
- `CdSe_Delta2`: correlated motion, which sharpens near-neighbour peaks.

The scripts free parameters in stages (lattice → scale → thermal → delta2 → all), which keeps the fit from wandering to unphysical values. In a series, every model starts from the same starting values, so their `Rw` values can be compared fairly.

#### Run it

From the `scripts` folder (see 2.7 for the `cd` command):

```
python fit_CdSe_MSC_with_series_struct.py
```

(or `python fit_CdSe_MSC.py` for one model). Close the summary `.csv` in Excel before running: an open file can't be updated.

> **What you should see in `results/MSNC435_hexane_sub/`** (one folder per `.gr`, made on the first run):
> - for every model: `<model>.fit`, `<model>.res` and `<model>.png` (titled `<gr name> - <model>`);
> - series script only: `MSNC435_hexane_sub_summary.csv`, one row per model with the atom counts, `Rw`, reduced χ², every refined value and its uncertainty, the refined lattice constant (`a_refined_A` = zoomscale × `MODEL_LATTICE_A`) and the fixed settings used; and `MSNC435_hexane_sub_summary.png`, the `Rw` of every model with the best one starred. This plot opens at the end, and the ranking (best `Rw` first) is printed.
>
> Fitting a model again overwrites its three files and replaces its row in the `.csv`; results of other models stay. A model that fails (e.g. a damaged `.xyz`) gets a row with the error message, and the series goes on.

#### Reading the results

- **Rank models by `Rw`.** Compare models with each other rather than against an absolute target. Real nanocrystals with ligands and surface disorder often give Rw of 0.2 or higher even for the right model.
- **Look at the difference curve**, not only the number. Random noise is good; a systematic oscillation means the model misses something.
- **`zoomscale`** should be close to 1.00. A value like 0.99 or 1.01 for every model suggests the Q scale (calibration distance) is slightly off.
- **Negative `Uiso` or `delta2`** means that fit is not physical.
- Ignore the "invalid" chi² labels, as in 2.7.

---

## Appendix A: Windows ↔ macOS command table {#appendix-a}

| Task | Windows (Anaconda Prompt) | macOS (Terminal) |
|---|---|---|
| Change folder | `cd /d "<ROOT>\folder"` | `cd "<ROOT>/folder"` |
| Go up one folder | `cd ..` | `cd ..` |
| List files | `dir` | `ls` |
| List all files in sub-folders | `dir /s` | `ls -R` |
| List matching files | `dir *.whl` | `ls *.whl` |
| Show a text file | `more file.xyz` | `less file.xyz` |
| Make a folder | `mkdir "folder name"` | `mkdir "folder name"` |
| Path separator | `\` | `/` |
| Network drive | a drive letter, e.g. `Z:\` | `/Volumes/<share>/` |
| Find text in a file | `findstr /n /i "text" file` | `grep -n -i "text" file` |

Commands that are the same on both: `conda ...`, `python ...`, `pip ...`, `cmi ...`, `pdfgetx3 ...`, `plotdata ...`.

**Viewing and editing Markdown in VS Code:** open the `.md` file, then **View → Command Palette…**, type `markdown preview` and choose **Markdown: Open Preview to the Side**. Edit on the left; the preview on the right updates as you type.

## Appendix B: Troubleshooting {#appendix-b}

| Where | Message or symptom | Cause and fix |
|---|---|---|
| 1.3 | ToS prompt rejects `yes` / `y` | Type `a` (accept) at the Terms of Service prompt. `y` is only for `Proceed ([y]/n)?`. |
| 1.3 | `ModuleNotFoundError: No module named 'diffpy'` | Environment not active. `conda activate diffpy.cmi_env`. |
| 1.4 | `WARNING: Example ... already exists` | Examples already copied; nothing to do (use `--force` only to restore originals). |
| 1.5 | `No matching distribution found for diffpy_pdfgetx` | Not in the wheel folder, or no wheel matches your Python. Change into `pdfgetx-2.4.0-wheels` and check the wheel list. |
| 1.5 | `... is not a supported wheel on this platform` | Wrong wheel chosen by hand. Match `cpXXX` and platform to your system. |
| 1.5 | `pdfgetx3` not recognized / `command not found` | Environment not active, or the install failed. Activate `diffpy.cmi_env` and reinstall. |
| 1.5 | `No module named 'diffpy.pdfgetx.tests'` | Expected; the 2.4.0 wheels have no test suite. |
| 1.6 | `SyntaxError: invalid decimal literal` after typing `pdfgetx3 ...` | You're at the `In [n]:` Python prompt. Type `exit()` first. |
| 2.2–2.4 | Dioptas: `The request is not supported. (os error 50)` when opening an image | The image is on a network drive. Copy it to a local folder and open the copy. |
| 2.2 | Beam centre jumps to ~0.4 × the typed value after Apply geometry | Pixel size not applied (Dioptas placeholder 79 µm). Type the pixel size again and press Enter, then re-enter the centre. |
| 2.2 | Red rings won't line up at all | Wrong calibrant selected, or Center Y counted from the other edge: try (image height − header Center Y). |
| 2.5 | `Configuration error: Chemical composition not known.` | `composition` line missing or still commented out (`#`) in `pdfgetx3.cfg`. |
| 2.5 | A setting seems ignored | It's commented out or misspelled. Run with `--verbose=info` and look for its `set config.<name>` line. |
| 2.5 | `qmaxinst reset to last nonzero point` / `qmax reset to the data boundary` | `qmaxinst`/`qmax` not set (still commented out), so PDFgetX3 used the end of the data. Remove the `#`. |
| 2.7 | `URLError ... cannot find the path specified` for a `.cif` | An older script that reads the CIF with `p_cif.parse_file(...)`, which fails on network drives. Use the current `fit_CeO2_calibrant.py`, which reads the file with Python's `open()`. |
| 2.7, 2.8 | `FileNotFoundError` for the `.gr`, `.cif` or `.xyz` | The file isn't in `data/gr` or `models`, or its name in `GR_NAME`, `CIF_NAME` or `XYZ_NAME` doesn't match exactly (including upper/lower case). |
| 2.8 | `WARNING: ..._summary.csv is open in another program` | Close the `.csv` in Excel. The script tries again after the next model; if it still can't, run the script again. |

## Appendix C: Worked example (20261106 – CdSe MSNC) {#appendix-c}

Values for the first data set analysed with this guide: oleate-capped CdSe nanocrystals (sample MSNC435) in hexane, CeO₂ calibrant.

| Quantity | Value | Source |
|---|---|---|
| Wavelength | 0.2099 Å (≈ 59.07 keV) | header |
| Detector | 2048 × 2048 pixels, 200 µm | header |
| Polarization factor | 0.99 (not applied by the beamline software) | header |
| Tilt / rotation | 0 / 0 (`implementTilt=false`) | header |
| Distance | 203.5 mm (header) → ≈ 205.5 mm (calibrated) | Dioptas |
| Beam centre (Dioptas FIT2D) | X ≈ 1035.9, Y ≈ 1033.9 px (header 1034.9, 1014.9; Y counted from the other edge) | Dioptas |
| Saturation threshold | 78,000,000 (sample and hexane, 1200 frames); CeO₂ maximum 6,553,500 | header |
| Q at nearest detector edge / corner | ≈ 22.7 / ≈ 27.6 Å⁻¹ (PDFgetX3 reported last data point 27.48 Å⁻¹) | calculated |
| PDFgetX3 starting settings | `QA`, composition `CdSe`, background `Hexane_d300-00000.xy`, bgscale 1.0, qmin 1.0, qmax 20, qmaxinst 22, rpoly 0.9 | 2.5 |
| CeO₂ lattice parameter | 5.4116 Å (reference); fitted 5.4149 Å \* | 2.7 |
| Qdamp, Qbroad | 0.0354, 0.0214 (Rw 0.094) \* | 2.7 |
| Target model | Cd₁₂₀Se₈₄ Cd-terminated tetrahedron, 8 Cd per edge, 204 atoms, a = 6.077 Å, Cd–Se 2.63 Å, edge ≈ 30.1 Å | models |
| Comparison models | tetrahedra with N = 5–10 Cd per edge (`tetra_N*.xyz`) | models |

\* To be updated: these values are from a CeO₂ G(r) made before PDFgetX3 was set up. They will be replaced with the values from `CeO2_d300-00000.gr` made as in 2.6.
