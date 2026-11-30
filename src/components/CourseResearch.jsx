export default function CourseResearch() {
  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
      <div>
        <span className="inline-block rounded-full border border-teal-500/30 bg-teal-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-teal-300">
          CSC 602 / SEN 505 / CSE 490 · HCI Course Alignment
        </span>
        <h2 className="mt-2 text-2xl font-extrabold text-white">
          Research Methodology, Personas &amp; Hypothesis Plan
        </h2>
        <p className="mt-1 text-sm text-slate-400">
          Structured directly around Lectures 1–5, Research Methodology, Sampling Methods, and Hypothesis Testing slides.
        </p>
      </div>

      {/* Research Question */}
      <div className="rounded-2xl border border-teal-500/30 bg-teal-500/5 p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-teal-400">
          Single-Sentence Research Question (RM Lecture Slides)
        </p>
        <p className="mt-2 text-base font-semibold text-white">
          &ldquo;Does an adaptive, dyslexia-friendly web reading interface with customizable typography, tinted color overlays, and synchronized voice highlighting significantly improve reading speed, comprehension accuracy, and perceived usability compared to standard web text formatting?&rdquo;
        </p>
      </div>

      {/* Personas */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <h3 className="text-base font-bold text-white">
            Persona 1: Rafi Ahmed (19) — University Student
          </h3>
          <p className="mt-1 text-xs text-teal-400">Primary Persona · Needfinding (Lecture 2)</p>
          <p className="mt-3 text-sm text-slate-300">
            Struggles with dense PDF lecture slides in English and Bengali. Often skips lines under exam time pressure and experiences eye fatigue on bright white pages.
          </p>
          <p className="mt-3 text-xs text-slate-400">
            <strong className="text-slate-200">Needs:</strong> Direct PDF import, line-tracking ruler, OpenDyslexic/Lexend font, and audio read-along.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <h3 className="text-base font-bold text-white">
            Persona 2: Nadia Islam (28) — Analyst
          </h3>
          <p className="mt-1 text-xs text-indigo-400">Secondary Persona · Inclusive Design (Lecture 5)</p>
          <p className="mt-3 text-sm text-slate-300">
            Reads lengthy reports daily and gets headaches from stark contrast and visual crowding. Prefers subtle Focus Mode and saved dark/cream presets without creating an account.
          </p>
          <p className="mt-3 text-xs text-slate-400">
            <strong className="text-slate-200">Needs:</strong> Saved local presets, Focus Mode paragraph dimming, and quick spacing sliders.
          </p>
        </div>
      </div>

      {/* Experiment & Stats Table */}
      <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900 p-5">
        <h3 className="mb-3 text-base font-bold text-white">
          Controlled Experiment &amp; Statistical Analysis Plan (Lecture 4)
        </h3>
        <table className="w-full text-left text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-slate-800 text-teal-400">
              <th className="py-2 pr-4">Element</th>
              <th className="py-2">Study Specification</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70 text-slate-300">
            <tr>
              <td className="py-2.5 pr-4 font-semibold text-white">Independent Variable (IV)</td>
              <td className="py-2.5">Interface Condition: Standard Web Format vs. DyslexEase Format</td>
            </tr>
            <tr>
              <td className="py-2.5 pr-4 font-semibold text-white">Dependent Variables (DVs)</td>
              <td className="py-2.5">Reading Speed (WPM), Comprehension Accuracy (%), SUS Usability Score (0–100)</td>
            </tr>
            <tr>
              <td className="py-2.5 pr-4 font-semibold text-white">Sampling Method</td>
              <td className="py-2.5">Purposive + Convenience Sampling (n = 20–30 university students, counterbalanced A/B order)</td>
            </tr>
            <tr>
              <td className="py-2.5 pr-4 font-semibold text-white">Hypotheses (α = 0.05)</td>
              <td className="py-2.5">
                H₀: Mean WPM &amp; accuracy are equal across formats. H₁: DyslexEase yields significantly higher WPM/accuracy.
              </td>
            </tr>
            <tr>
              <td className="py-2.5 pr-4 font-semibold text-white">Statistical Test</td>
              <td className="py-2.5">Paired Samples t-test (using exported CSV from the A/B Experiment tab)</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
