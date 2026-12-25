---
title: "PaperGlide"
order: 12
tagline: "A fast PDF reader for research papers that reads them aloud the way a scientist would."
icon: /images/apps/paperglide.svg
repo: "PaperGlide"            # GitHub repository name (github.com/moinulshdu/<repo>)
status: released          # released  or  coming-soon
web_app: ""  # optional link to a browser / phone version
platforms: [Windows, macOS, Linux]
tags: [PDF, Reading, Read aloud, Research papers]
# This app has real installers, so the download section shows these files instead of the Python steps.
installers:
  - { for: "Windows 10 or 11", file: "Windows-Setup.exe", how: "Click More info, then Run anyway." }
  - { for: "Mac with Apple chip (M1 or newer)", file: "macOS-AppleSilicon.dmg", how: "Drag PaperGlide into Applications and open it. After the warning, go to System Settings › Privacy & Security and click Open Anyway." }
  - { for: "Mac with Intel chip", file: "macOS-Intel.dmg", how: "The same steps as above." }
  - { for: "Linux, most systems", file: "Linux-x86_64.AppImage", how: "Allow it to run as a program in its Properties, then double-click it." }
  - { for: "Ubuntu 24.04 or newer", file: "Linux-amd64.deb", how: "Double-click it to install." }
screenshots:
  - { src: /images/apps/paperglide/reading.png, caption: "Contents on the left, all figures, tables and equations on the right" }
  - { src: /images/apps/paperglide/read-aloud.png, caption: "Read Aloud follows the text and skips citation numbers" }
  - { src: /images/apps/paperglide/copy-equation.png, caption: "Select from any word to any other word, equations included, and copy it as a sharp image" }
  - { src: /images/apps/paperglide/word-libraries.png, caption: "Teach it the terms of your own field" }
  - { src: /images/apps/paperglide/read-a-graph.png, caption: "Read a Graph: turn a published curve into numbers" }
---
## Overview

PaperGlide is a PDF reader made for research papers. It stays smooth with 30 to 50 PDFs open, marks up and signs them, and reads them aloud in a natural voice that works without the internet.

I built it because ordinary readers stumble over scientific text. PaperGlide says CdSe, 2.5 × 10⁵ M⁻¹ cm⁻¹ and Fig. 3a the way a person would, skips citation numbers, and reads short equations in words.

## Key features

- **Read Aloud for science:** chemical formulas, units, abbreviations as the paper defines them, equations and figure captions. Jump between sections, set a timer, or save a paper as an audio file.
- **Word libraries:** find the terms in your own papers that it is unsure of, listen, correct them, and share them as a file. A chemistry library is included.
- **Copy anything exactly:** select from the middle of one line to the middle of another and copy it as text or as a sharp image, equations included.
- **Markup:** highlights, underline, notes, text, drawings, stamps and signatures.
- **Read a Graph:** get the x and y values of a published curve, correct them by hand, and save them for Excel.
- **Figures, tables and equations in one list,** and a contents list for papers that have none.
- **Compare two versions** of a manuscript, and export all notes to Word, Markdown or a table.
- **Split view, tabs, night mode** and page tools: merge, split, rotate, crop and recognize text in scans.
- **Sync My Devices (optional):** keep your words, reading places and voice choices the same on all your computers, through a folder in your own Google Drive.
- **Updates from inside the app,** with a way back to earlier versions.

## Privacy

PDFs stay on your computer. There is no account and no tracking. Sync is off until you connect your own Google Drive, and it never uploads your PDFs. Details are in the [privacy policy](/paperglide/privacy.html) and the [terms](/paperglide/terms.html).

## Who it is for

Students and researchers who read many papers, want to listen to them while walking or working, or need figures, equations and data out of a PDF.
