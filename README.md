# DyslexEase — Dyslexia-Friendly Reading Assistant Website

An accessible, client-side web application and controlled HCI usability testing platform built for **CSC 602 / SEN 505 / CSE 490 (Human-Computer Interaction)**.

## Features

- **Reading Studio:**
  - Switchable dyslexia-friendly fonts (**OpenDyslexic**, **Lexend**, **Atkinson Hyperlegible**, **Verdana**, **Noto Sans Bengali**).
  - Real-time controls for font size, letter spacing, word spacing, and line height.
  - 6 low-glare tinted color overlays (*Warm Cream*, *Soft Blue*, *Soft Peach*, *Calm Mint*, *Lavender*, *Low-Glare Dark*).
  - **Reading Guide Ruler**, **Paragraph Focus Mode**, and **Bionic Word Anchors**.
  - **Multimodal Read-Aloud (TTS):** Web Speech API narration (`en-US` and `bn-BD`) with live word highlighting and adjustable playback speed.
  - **Client-Side PDF & TXT Import:** Extracts selectable text from `.pdf` documents in-browser using `pdfjs-dist`.
  - Quick profile presets persisted locally via `localStorage`.
- **Before / After Comparison:** Side-by-side demonstration contrasting standard dense serif layout against inclusive typography.
- **Controlled A/B Experiment Mode:** Counterbalanced within-subjects trials measuring **WPM**, **comprehension accuracy (%)**, and **System Usability Scale (SUS 0–100)** with CSV export for paired *t*-tests.
- **HCI Course Map:** Research question, user personas, independent/dependent variables, sampling plan, and hypothesis formulation.

## Tech Stack

- **Frontend:** React 19, Vite 6, Tailwind CSS v4
- **Icons:** Lucide React
- **PDF Extraction:** `pdfjs-dist`
- **Browser APIs:** Web Speech API (`speechSynthesis`), Web Storage API (`localStorage`), Performance & Blob APIs
- **Linting:** Oxlint

## Running Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```
