# DyslexEase — Dyslexia-Friendly Reading Assistant

![React](https://img.shields.io/badge/React-19.3-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.x-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?logo=tailwindcss&logoColor=white)
![WCAG AA](https://img.shields.io/badge/Accessibility-WCAG_AA-10B981)
![HCI Course Project](https://img.shields.io/badge/Course-CSC_602_%2F_SEN_505_%2F_CSE_490-6366F1)

An accessible, client-side reading assistant and controlled **Human-Computer Interaction (HCI)** usability testing platform built for **CSC 602 / SEN 505 / CSE 490**.

**DyslexEase** helps readers with dyslexia, visual crowding, and reading fatigue transform dense digital text or uploaded PDFs into comfortable, customizable typography paired with synchronized audio playback—and includes a built-in within-subjects A/B experiment to measure its impact empirically.

---

## Key Features

### 1. Reading Studio (`ReadingStudio.jsx`)
- **Dyslexia-Friendly Typography:** Switch between **OpenDyslexic**, **Lexend**, **Atkinson Hyperlegible**, **Verdana**, and **Noto Sans Bengali** (supports both English and Bangla text).
- **Live Spacing & Size Sliders:** Adjust font size (`14–32px`), letter spacing (`0–6px`), word spacing (`0–18px`), and line height (`1.3×–3.0×`) in real time.
- **6 Low-Glare Tinted Overlays:** *Warm Cream* (`#FEFCE8`), *Soft Blue* (`#EFF6FF`), *Soft Peach* (`#FFF7ED`), *Calm Mint* (`#F0FDF4`), *Lavender* (`#FAF5FF`), and *Low-Glare Dark* (`#111827`).
- **Quick Profiles & Local Persistence:** One-click presets (*Balanced Study*, *High Support*, *Night Comfort*) automatically saved in `localStorage` (`dyslexease_settings_v1`) with instant `Reset`.
- **Visual Tracking & Cognitive Aids:**
  - **Reading Guide Ruler:** Smooth mouse-tracking highlight strip to prevent losing your line.
  - **Paragraph Focus Mode:** Dims inactive paragraphs to lower visual clutter.
  - **Bionic Word Anchors:** Bold-prefixes word beginnings to anchor eye fixation.
- **Multimodal Text-to-Speech (TTS):** Uses the browser `window.speechSynthesis` API (`en-US` and `bn-BD` auto-detection) with adjustable speed (`0.60×–1.50×`), live word highlighting, and double-click-to-read from any word.
- **Client-Side PDF & Text Import:** Upload `.pdf` files (extracts selectable text across up to 15 pages using `pdfjs-dist`), upload `.txt` files, paste custom text, or load built-in English/Bangla samples.

### 2. Before / After Comparison (`BeforeAfterCompare.jsx`)
- Side-by-side visual comparison contrasting dense justified serif formatting (`Times New Roman`, `13px`, `#FFFFFF` glare) against DyslexEase's accessible formatting (`Lexend`, `18px`, `2.05×` line height, warm cream tint, left alignment).

### 3. Controlled A/B Experiment Mode (`ExperimentMode.jsx`)
- **Counterbalanced Within-Subjects Design:** Participants read two equivalent passages (`Passage A` and `Passage B`) under *Standard* vs. *DyslexEase* conditions (`Standard First → DyslexEase Second` or vice versa).
- **Automated Metrics:** Measures reading time (`performance.now()`), **Words Per Minute (WPM)**, **comprehension accuracy (%)** via 3-question checks, and the **10-item System Usability Scale (SUS, 0–100)**.
- **Research Data Export:** Persists sessions locally (`dyslexease_experiment_logs_v1`) and exports participant data as `dyslexease_hci_experiment.csv` for paired *t*-tests in Python, R, SPSS, or Excel.

### 4. HCI Course Map (`CourseResearch.jsx`)
- Documents the single-sentence **Research Question**, primary & secondary **User Personas**, **Independent/Dependent Variables**, **Sampling Plan** (purposive + convenience sampling), and **Hypotheses** ($H_0$ / $H_1$ at $\alpha = 0.05$).

---

## Tech Stack

| Layer | Technology | Role |
|---|---|---|
| **UI Framework** | React `19.3.1` (`react`, `react-dom`) | Modular 4-tab SPA |
| **Build Tool** | Vite `6.x` + `@vitejs/plugin-react` | Dev server & static production bundler |
| **Styling** | Tailwind CSS `4.3.5` (`@tailwindcss/vite`) | Responsive accessible UI & custom font utilities |
| **Icons** | Lucide React `1.84.0` | Crisp UI iconography |
| **PDF Extraction** | `pdfjs-dist` `6.5.438` | In-browser PDF text parsing (no server upload) |
| **Browser APIs** | Web Speech API, Web Storage API, Performance & Blob APIs | Multimodal TTS, preference persistence, WPM timing, CSV export |
| **Linter** | Oxlint `1.94.0` | Fast static code checks |

---

## Project Structure

```text
dyslexease-web/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── BeforeAfterCompare.jsx   # Standard vs. DyslexEase side-by-side view
│   │   ├── CourseResearch.jsx       # HCI personas, research question & stats plan
│   │   ├── ExperimentMode.jsx       # Counterbalanced A/B trials, SUS & CSV export
│   │   ├── Navbar.jsx               # Accessible 4-tab header navigation
│   │   └── ReadingStudio.jsx        # Typography, overlays, ruler, PDF import & TTS
│   ├── data/
│   │   └── courseContent.js         # Fonts, overlays, presets, passages & SUS items
│   ├── utils/
│   │   └── pdfExtractor.js          # pdfjs-dist worker setup & text extraction
│   ├── App.jsx                      # Root view switcher
│   ├── index.css                    # Tailwind CSS + font utility classes
│   └── main.jsx                     # React entry point
├── index.html                       # Google Fonts & OpenDyslexic CDN links
├── package.json
└── vite.config.js
```

---

## Getting Started

### Prerequisites
- **Node.js** `v18+` (verified on `v24.18.0`) and **npm**

### Installation & Local Development

```bash
# 1. Clone the repository
git clone https://github.com/SaraMahajabin/Dyslexia-Friendly-Reading-Assistant-Website.git
cd Dyslexia-Friendly-Reading-Assistant-Website

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open the local URL printed in the terminal (typically `http://localhost:5173`).

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts Vite development server with HMR |
| `npm run build` | Builds optimized static production bundle into `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs `oxlint` static analysis across source files |

---

## Deployment (GitHub Pages)

This repository includes an automated GitHub Actions workflow (`.github/workflows/deploy.yml`) that builds and deploys the site whenever changes are pushed to `main`.

1. Open **Settings → Pages** in the GitHub repository.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Once the workflow finishes, your live site will be available at:
   `https://saramahajabin.github.io/Dyslexia-Friendly-Reading-Assistant-Website/`

---

## Privacy & Client-Side Architecture

All text processing, PDF parsing, TTS synthesis, preference storage, and experiment logging run **100% locally in the user's browser**. No uploaded documents or reading activity are sent to any external server.

---

## Academic Context

Developed as an HCI course project for **CSC 602 / SEN 505 / CSE 490 (User Interface Design & Development / Special Topics in CSE)**, applying User-Centered Design, Inclusive & Assistive Technology, Multimodal Interaction, Heuristic Evaluation, and Controlled Experimentation.
