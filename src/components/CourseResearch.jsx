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
    </div>
  );
}
