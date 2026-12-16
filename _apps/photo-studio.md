---
title: "Photo Studio"
order: 11
tagline: "A focused photo editor for astrophotography, landscapes, family and scientific images, on desktop and phone."
icon: /images/apps/photo-studio.svg
repo: "PhotoStudio"            # GitHub repository name (github.com/moinulshdu/<repo>)
status: released          # released  or  coming-soon
web_app: "https://moinulshdu.github.io/PhotoStudio/"  # optional link to a browser / phone version
platforms: [Windows, macOS, Linux, iPhone, Android]
tags: [Photography, Astrophotography, Image processing, Electron microscopy]
screenshots:
  - { src: /images/apps/photo-studio/astro.jpg, caption: "Astro tab: gradient removal, neutralization and stretch of a stacked image" }
  - { src: /images/apps/photo-studio/curves-levels.jpg, caption: "Curves and GIMP-style Levels for each color channel" }
  - { src: /images/apps/photo-studio/auto-filters.jpg, caption: "Auto, filters and presets" }
  - { src: /images/apps/photo-studio/phone.jpg, caption: "On an iPhone: Light › Exposure pinned, with the ruler slider" }
  - { src: /images/apps/photo-studio/particles.jpg, caption: "Particles tab: ImageJ-style TEM particle analysis with size histogram and fits" }
---
## Overview

Photo Studio is a focused photo editor for post-processing camera photos. It has the tools I actually use, not everything in Photoshop: the iPhone Photos edits, the Lightroom essentials, masks, and a full astrophotography workflow for stacked deep-sky and Milky Way images. It replaces my GIMP + Lightroom routine.

The desktop and phone versions are the same app with the same tools. Open it in a browser, install it on an iPhone or Android phone, or download it for Windows, macOS and Linux. Photos never leave your device.

## Key features

- **Opens almost anything:** JPEG, Sony ARW and other camera RAW files, TIFF 8/16/32-bit, PNG, FITS and iPhone HEIC photos.
- **iPhone Photos edits:** Auto with a strength slider, Exposure, Brilliance, Highlights, Shadows, Contrast, Brightness, Black Point, Warmth, Tint, Vibrance, Definition, Noise Reduction, Vignette and filters.
- **Lightroom-style tools:** Whites/Blacks, Clarity, Texture, Dehaze, tone curves, color mixer (HSL), color grading, lens fixes, presets and batch export.
- **Masks:** AI Subject, Brush, Linear and Radial gradients, Color and Luminance range, Stars only and Background only, combined with Add, Subtract and Intersect.
- **Astrophotography:** auto-stretch, arcsinh and generalized hyperbolic stretch, GIMP-style Levels for R, G and B, gradient removal, background neutralization, green-noise removal (SCNR), star reduction and hot-pixel removal.
- **Clean Up, crop and perspective:** heal spots, straighten, fix converging verticals.
- **Markup and signatures:** pen, marker, arrows, shapes, speech bubbles and text, plus a signature you can draw, type or upload.
- **Layers:** put a second image on top, move, resize and rotate it, set its opacity, crop it to a shape or a hand-drawn outline, and edit it separately.
- **iPhone-style phone layout:** one bottom bar with pinned tools, value dials and a ruler slider.
- **Science tools:** pixel inspector, false-color maps, scale bar and measuring, and an edit report with an integrity summary for figures.
- **TEM / SEM particle analysis (ImageJ-style):** scale read from the file or the scale bar, background subtraction, ImageJ threshold methods, watershed separation, shape-based size for spheres, cubes, tetrahedra, octahedra, rods and plates, hand corrections, saveable analysis presets per sample and instrument, a results table with size histogram and Gaussian/log-normal fits, multi-image datasets, and FFT d-spacings for HRTEM.
- **Favorites, Night mode and export:** pin your most-used sliders, use a red screen in the field, export JPEG, 16-bit TIFF or PNG with or without GPS location.

## Who it is for

Photographers who post-process DSLR or mirrorless photos and stacked astro images, and scientists who need careful, documented image adjustments and nanoparticle size statistics from electron micrographs — on a computer or a phone.
