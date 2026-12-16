---
title: "Nanocrystal Builder"
order: 2
tagline: "Atomistic .xyz models of nanocrystals of any shape, size and truncation — straight from CIF files."
icon: /images/apps/nanocrystal-builder.svg
repo: "NanocrystalBuilder"            # GitHub repository name (github.com/moinulshdu/<repo>)
status: released          # released  or  coming-soon
web_app: ""  # optional link to a browser / phone version
platforms: [Windows, macOS, Linux]
tags: [Crystallography, Modelling, PDF analysis]
screenshots:
  - { src: /images/apps/nanocrystal-builder/main-window.png, caption: "A truncated CdSe tetrahedron coloured by number of bonds, with its atom counts and coordination" }
  - { src: /images/apps/nanocrystal-builder/core-shell-slice.png, caption: "CdSe/CdS core/shell tetrahedron sliced through the centre to show the core" }
  - { src: /images/apps/nanocrystal-builder/perovskite-polyhedra.png, caption: "CsPbBr3 nanocube with PbBr6 octahedra" }
  - { src: /images/apps/nanocrystal-builder/unit-cell-bond-report.png, caption: "A wurtzite unit cell drawn as in VESTA, with the bond report of the CIF file" }
  - { src: /images/apps/nanocrystal-builder/series.png, caption: "Series: every candidate model for one nanocrystal in one go" }
---
## Overview

Nanocrystal Builder generates atom-by-atom models (.xyz files) of nanocrystals from a crystal structure (.cif). I built it for pair distribution function (PDF) analysis, where every plausible structure of one nanocrystal has to be built and tested against the data. It replaced three separate scripts I used to make, rotate and draw models, and it draws the models in the style of VESTA.

## Key features

- **Reads any CIF file** with a built-in reader; CdSe, CdS, ZnS (zinc blende and wurtzite) and CsPbBr3 are included. A bond report for every site flags unusual structures, and Edit Structure saves a corrected copy.
- **Exact zinc-blende tetrahedra** with equal or per-corner truncation, edge truncation, and Cd- or Se-terminated surfaces.
- **Perovskite nanocubes** (CsPbBr3, cubic or orthorhombic) with CsBr- or PbBr2-terminated surfaces.
- **Cut shapes:** sphere, cube, octahedron, cuboctahedron, rod and custom facets (h k l).
- **Advanced:** core/shell models, slicing through a model to see its core, lattice scaling, random doping, and deleting atoms by hand or along any plane.
- **Series mode:** writes whole families of models at once, with a summary table (CSV) of sizes and compositions.
- **VESTA-style viewer:** bond table, unit cells with complete polyhedra, shaded coordination polyhedra, views along any direction or plane, measuring.
- **Export:** XYZ, PDB, CIF, POSCAR and extended XYZ; PNG, SVG vector images and rotating GIF animations.
- **Verified:** reproduces the models of my original scripts atom for atom.

## Who it is for

Anyone modelling nanocrystal structures for PDF, scattering or simulation work who wants reproducible models without writing code.
