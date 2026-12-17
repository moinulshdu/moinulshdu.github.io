---
title: "Nanocrystal Builder"
order: 2
tagline: "Has the ability to make nanocrystals of any shape, size and truncation from a user defined .cif file."
icon: /images/apps/nanocrystal-builder.svg
repo: "NanocrystalBuilder"            # GitHub repository name (github.com/moinulshdu/<repo>)
status: released          # released  or  coming-soon
web_app: "https://moinulshdu.github.io/NanocrystalBuilder/"  # browser / phone version
platforms: [Windows, macOS, Linux, Browser iPhone Android Computer]
tags: [Crystallography, Modelling, PDF analysis]
screenshots:
  - { src: /images/apps/nanocrystal-builder/main-window.png, caption: "A truncated CdSe tetrahedron coloured by number of bonds, with its atom counts and coordination" }
  - { src: /images/apps/nanocrystal-builder/core-shell-slice.png, caption: "CdSe/CdS core/shell tetrahedron sliced through the centre to show the core" }
  - { src: /images/apps/nanocrystal-builder/perovskite-polyhedra.png, caption: "CsPbBr3 nanocube with PbBr6 octahedra" }
  - { src: /images/apps/nanocrystal-builder/unit-cell-bond-report.png, caption: "A wurtzite unit cell drawn as in VESTA, with the bond report of the CIF file" }
  - { src: /images/apps/nanocrystal-builder/series.png, caption: "Series: every candidate model for one nanocrystal in one go" }
doi: "10.5281/zenodo.25296552"
citation: "Islam, M. M. (2026). Nanocrystal Builder (Version 2.0.2) [Computer software]. Zenodo. https://doi.org/10.5281/zenodo.25296552"
bibtex: |
  @software{islam_nanocrystal_builder,
    author    = {Islam, Md Moinul},
    title     = {Nanocrystal Builder},
    year      = {2026},
    version   = {2.0.2},
    publisher = {Zenodo},
    doi       = {10.5281/zenodo.25296552},
    url       = {https://doi.org/10.5281/zenodo.25296552}
  }
---
## Overview

Nanocrystal Builder generates atom-by-atom models (.xyz files) of nanocrystals from any crystal structure (.cif file). You choose a shape that suits the crystal structure and set its size and other parameters, such as the diameter of a sphere, the edge length of a tetrahedron or a cube, and how far the corners are truncated. This removes the tedious work of cutting a finite nanocrystal out of the bulk crystal by hand, one plane at a time. Advanced users can still cut along any planes they choose.

Models render quickly, with an optional perspective view. The main advantage is series mode: it builds a whole family of nanocrystals of the same shape in one go and saves each as an .xyz file. This is especially useful for methods such as pair distribution function (PDF) analysis, where many candidate structures must be built and tested against the data.

Nanocrystal Builder runs as a desktop app on Windows, macOS and Linux, and is easy to install. Since version 2.0, it also runs [in a web browser](https://moinulshdu.github.io/NanocrystalBuilder/), so you can build and view nanocrystals, or a whole series of them, on your phone.

If Nanocrystal Builder helps your work, please cite it. Copy the reference or the BibTeX entry below, or use the **Cite this repository** button on its [GitHub page](https://github.com/moinulshdu/NanocrystalBuilder). Please also cite the crystal structures you used; the app shows the source paper and database link for each one.

{% include cite.html %}


## Key features

- **Reads any CIF file** with a built-in reader; 27 structures are included (26 from the free Crystallography Open Database, each shown with its citation link). A bond report for every site flags unusual structures, and Edit Structure saves a corrected copy.
- **Exact zinc-blende tetrahedra** with equal or per-corner truncation, edge truncation, and Cd- or Se-terminated surfaces.
- **Perovskite nanocubes** (CsPbBr3, cubic or orthorhombic) with CsBr- or PbBr2-terminated surfaces.
- **Cut shapes:** sphere, cube, octahedron, cuboctahedron, rod, nanoplatelet, Wulff shape and custom facets (h k l); dot-in-rods; icosahedra and decahedra for metals.
- **Advanced:** core/shell models, stacking faults and polytypes, capping atoms, slicing through a model to see its core, lattice scaling, random doping, and deleting atoms by hand or along any plane.
- **Simulated scattering and PDF:** S(Q), F(Q), G(r) with partials, powder patterns, 2D detector images and HAADF-like projections, with every equation and its references in the Help.
- **Series mode:** writes whole families of models at once, with a summary table (CSV) of sizes and compositions.
- **VESTA-style viewer:** bond table, unit cells with complete polyhedra, shaded coordination polyhedra, views along any direction or plane, measuring.
- **Export:** XYZ, PDB, CIF, POSCAR, extended XYZ, LAMMPS, GROMACS, Gaussian, ORCA and CP2K; PNG, SVG vector images and rotating GIF animations.
- **Web app:** the model fills the screen and the controls float over it in see-through panels; works offline and can be added to the home screen. Nothing is uploaded.
- **Verified:** reproduces the models of my original scripts atom for atom; the web app gives the same atoms as the desktop app.

## Who it is for

Anyone modelling nanocrystal structures for PDF, scattering or simulation work who wants reproducible models without writing code.
