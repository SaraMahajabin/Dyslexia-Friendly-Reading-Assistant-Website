<div align="center">

![DyslexEase Banner](./docs/hero-banner.svg)

<br/>

[![Live Demo](https://img.shields.io/badge/Live_Website-GitHub_Pages-2DD4BF?style=for-the-badge&logo=github&logoColor=0F172A)](https://saramahajabin.github.io/Dyslexia-Friendly-Reading-Assistant-Website/)
[![React](https://img.shields.io/badge/React-19.3-61DAFB?style=for-the-badge&logo=react&logoColor=0F172A)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![WCAG AA/AAA](https://img.shields.io/badge/Accessibility-WCAG_AA%2FAAA-10B981?style=for-the-badge)](https://www.w3.org/WAI/standards-guidelines/wcag/)

<br/>

**An inclusive, privacy-first web reading assistant and empirical HCI usability lab built for CSE 490 / SEN 505 / CSC 602.**

[🚀 Try Live App](https://saramahajabin.github.io/Dyslexia-Friendly-Reading-Assistant-Website/) • [🛠️ Features](#-feature-showcase) • [🧪 A/B Experiment](#-controlled-ab-experiment--paired-t-test) • [💻 Run Locally](#-getting-started)

</div>

---

> [!NOTE]
> **Why DyslexEase?** Standard web pages pack dense serif text onto stark `#FFFFFF` backgrounds, triggering visual crowding, line skipping, and reading fatigue. DyslexEase transforms any pasted text or uploaded PDF into an adaptive visual + audio environment while running a built-in controlled experiment to measure reading speed (WPM), comprehension, and usability (SUS).

---

## ✨ Visual Interface Preview

<div align="center">

![DyslexEase Reading Studio Showcase](./docs/studio-showcase.svg)

</div>

---

## 🎯 Feature Showcase

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🔤 Adaptive Typography &amp; Overlays</h3>
      <ul>
        <li><b>5 Specialized Fonts:</b> <code>OpenDyslexic</code>, <code>Lexend</code>, <code>Atkinson Hyperlegible</code>, <code>Verdana</code>, and <code>Noto Sans Bengali</code> (English + Bangla).</li>
        <li><b>Granular Spacing:</b> Live sliders for font size (<code>14–32px</code>), letter spacing (<code>0–6px</code>), word spacing (<code>0–18px</code>), and line height (<code>1.3×–3.0×</code>).</li>
        <li><b>6 Low-Glare Overlays:</b> Warm Cream, Soft Blue, Soft Peach, Calm Mint, Lavender, and Low-Glare Dark.</li>
        <li><b>Live WCAG 2.1 Meter:</b> Automatically calculates exact contrast ratio and <code>AA / AAA</code> grade.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>🔊 Multimodal &amp; Cognitive Aids</h3>
      <ul>
        <li><b>Reading Guide Ruler:</b> Mouse- and touch-draggable horizontal strip that anchors eye tracking across lines.</li>
        <li><b>Bionic Word Anchors &amp; Syllable Dots:</b> Bold word prefixes + toggleable <code>in·ter·act</code> syllable breaks.</li>
        <li><b>Paragraph Focus Mode:</b> Dims inactive paragraphs to lower cognitive load.</li>
        <li><b>Web Speech API TTS:</b> Word-highlighted narration (<code>0.60×–1.50×</code>) with <code>en-US</code> &amp; <code>bn-BD</code> detection.</li>
        <li><b>Client-Side PDF.js Import:</b> Extracts selectable text from uploaded <code>.pdf</code> and <code>.txt</code> files in-browser.</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>👁️ Before / After + Empathy Simulator</h3>
      <ul>
        <li>Side-by-side comparison of dense justified serif text vs. DyslexEase formatting.</li>
        <li><b>Simulate Visual Crowding Toggle:</b> Lets neurotypical evaluators briefly feel letter-jitter and tight-line tracking fatigue.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>📱 Responsive &amp; Privacy-First</h3>
      <ul>
        <li>Smooth scrolling &amp; collapsible mobile controls tuned for <b>phone, tablet, and desktop</b>.</li>
        <li>Saved quick profiles (<i>Balanced Study</i>, <i>High Support</i>, <i>Night Comfort</i>) via <code>localStorage</code>.</li>
        <li><b>100% Client-Side:</b> Zero backend tracking—uploaded PDFs never leave your device.</li>
      </ul>
    </td>
  </tr>
</table>

---

## 🎓 HCI Course Alignment & Research Pipeline

<div align="center">

![HCI Research Pipeline](./docs/hci-workflow.svg)

</div>

```mermaid
flowchart LR
    A[Participant Setup &amp; Consent] --> B{Counterbalanced Order}
    B -->|Order 1| C1[Standard UI → Quiz] --> D1[DyslexEase UI → Quiz]
    B -->|Order 2| D2[DyslexEase UI → Quiz] --> C2[Standard UI → Quiz]
    D1 --> E[10-Item SUS Scale]
    C2 --> E
    E --> F[Live WPM, Accuracy &amp; Paired t-Test + CSV Export]
```

### 🧪 Controlled A/B Experiment & Paired *t*-Test
- **Research Question:** *Does an adaptive, dyslexia-friendly web reading interface with customizable typography, tinted overlays, and synchronized voice highlighting significantly improve reading speed, comprehension accuracy, and perceived usability compared to standard web formatting?*
- **Independent Variable (IV):** Interface Format (`Standard Web UI` vs. `DyslexEase UI`).
- **Dependent Variables (DVs):** Reading Speed (`WPM`), Comprehension Accuracy (`%`), and System Usability Scale (`SUS 0–100`).
- **Built-in Analytics:** Once `n ≥ 2` sessions are saved locally, `ExperimentMode` computes **Mean WPM**, **Mean Accuracy**, **Mean SUS**, **Paired *t*-test ($t$, $df$, two-tailed $p$-value)**, and exports `dyslexease_hci_experiment.csv` for external verification.

---

## 🧰 Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Frontend** | React `19.3.1`, React DOM | Modular 4-tab SPA (`Reading Studio`, `Before / After`, `A/B Experiment`, `HCI Course Map`) |
| **Build & Tooling** | Vite `6.x`, `@vitejs/plugin-react` | Instant HMR & GitHub Pages subpath bundling |
| **Styling** | Tailwind CSS `4.3.5` (`@tailwindcss/vite`) | Responsive layout, smooth scrolling, and custom font classes |
| **Icons** | Lucide React `1.84.0` | Accessible UI iconography |
| **PDF Parsing** | `pdfjs-dist` `6.5.438` | In-browser `.pdf` text extraction (`<= 15` pages) |
| **Browser APIs** | Web Speech API, Web Storage API, Performance &amp; Blob APIs | Synchronized TTS, local presets/logs, WPM timing, CSV export |
| **Quality & CI/CD** | Oxlint `1.94.0` + GitHub Actions | Zero-warning linting &amp; automated GitHub Pages deployment |

---

<details>
<summary><b>📂 Project Structure (Click to expand)</b></summary>

```text
dyslexease-web/
├── .github/workflows/
│   └── deploy.yml                  # Automated GitHub Pages CI/CD pipeline
├── docs/
│   ├── hero-banner.svg             # README hero banner graphic
│   ├── studio-showcase.svg         # Reading Studio UI overview graphic
│   └── hci-workflow.svg            # HCI research pipeline graphic
├── public/
│   └── favicon.svg                 # Custom open-book + reading-guide SVG icon
├── src/
│   ├── components/
│   │   ├── BeforeAfterCompare.jsx  # Side-by-side comparison + empathy simulator
│   │   ├── CourseResearch.jsx      # Personas, research question &amp; study plan
│   │   ├── ExperimentMode.jsx      # Counterbalanced A/B trials, SUS &amp; t-test
│   │   ├── Logo.jsx                # Custom brand SVG component
│   │   ├── Navbar.jsx              # Responsive 4-tab header navigation
│   │   └── ReadingStudio.jsx       # Fonts, overlays, ruler, PDF import &amp; TTS
│   ├── data/
│   │   └── courseContent.js        # Fonts, overlays, presets, passages &amp; SUS items
│   ├── utils/
│   │   ├── pdfExtractor.js         # Client-side PDF.js worker &amp; text extractor
│   │   └── stats.js                # WCAG 2.1 contrast, syllables &amp; paired t-test
│   ├── App.jsx                     # Root tab controller + smooth scroll
│   ├── index.css                   # Tailwind CSS, smooth scroll &amp; animations
│   └── main.jsx                    # React root entry point
├── index.html
├── package.json
└── vite.config.js
```

</details>

---

## 💻 Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/SaraMahajabin/Dyslexia-Friendly-Reading-Assistant-Website.git
cd Dyslexia-Friendly-Reading-Assistant-Website

# 2. Install dependencies
npm install

# 3. Start local development server
npm run dev
```

| Script | Action |
|---|---|
| `npm run dev` | Start Vite dev server with HMR (`http://localhost:5173`) |
| `npm run build` | Build production static bundle into `dist/` |
| `npm run preview` | Preview the built production bundle locally |
| `npm run lint` | Run `oxlint` static checks across source files |

---

<div align="center">

Built with ❤️ for **CSC 602 / SEN 505 / CSE 490 — Human-Computer Interaction** · [Open Live Website](https://saramahajabin.github.io/Dyslexia-Friendly-Reading-Assistant-Website/)

</div>
