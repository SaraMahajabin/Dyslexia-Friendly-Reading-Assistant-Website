import { CheckCircle2, XCircle } from 'lucide-react';

export default function BeforeAfterCompare() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-8 text-center">
        <span className="inline-block rounded-full border border-teal-500/30 bg-teal-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-teal-300">
          Lecture 3 &amp; 5 · Visual Design &amp; Accessibility
        </span>
        <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
          Standard Web Text vs. DyslexEase Format
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-400">
          Same content, side by side. Notice how typography, contrast, line width, and spacing directly transform visual crowding and cognitive load.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Standard Bad UI */}
        <article className="overflow-hidden rounded-2xl border border-rose-500/30 bg-slate-900">
          <div className="flex items-center justify-between border-b border-rose-500/20 bg-rose-500/10 px-5 py-3.5">
            <div className="flex items-center gap-2 font-bold text-rose-300">
              <XCircle className="h-5 w-5" />
              Standard Dense Interface
            </div>
            <span className="text-xs font-semibold text-rose-300/80">High Visual Crowding</span>
          </div>

          <div className="bg-white p-6 text-black" style={{ fontFamily: 'Times New Roman, serif', fontSize: '13px', lineHeight: 1.35, textAlign: 'justify' }}>
            <p className="mb-2">
              Visual crowding occurs when closely packed characters and narrow line spacing make individual letters appear to blur, merge, or swap positions during sustained reading. Justified margins create uneven rivers of white space across the paragraph that pull the reader&apos;s eyes vertically away from the current line.
            </p>
            <p>
              Pure stark white backgrounds reflect excessive brightness onto the retina, increasing visual fatigue and forcing frequent backtracking across lines in long academic articles or online examination passages.
            </p>
          </div>

          <ul className="space-y-1.5 px-5 py-4 text-xs text-slate-300">
            <li>• Serif font (Times New Roman) with decorative hooks</li>
            <li>• Small 13px text &amp; tight 1.35 line height</li>
            <li>• Full-justified alignment creating uneven word gaps</li>
            <li>• Stark #FFFFFF glare background</li>
          </ul>
        </article>

        {/* DyslexEase Optimized UI */}
        <article className="overflow-hidden rounded-2xl border border-emerald-500/30 bg-slate-900">
          <div className="flex items-center justify-between border-b border-emerald-500/20 bg-emerald-500/10 px-5 py-3.5">
            <div className="flex items-center gap-2 font-bold text-emerald-300">
              <CheckCircle2 className="h-5 w-5" />
              DyslexEase Inclusive Interface
            </div>
            <span className="text-xs font-semibold text-emerald-300/80">Low Cognitive Load</span>
          </div>

          <div
            className="font-lexend bg-[#FEFCE8] p-6 text-slate-900"
            style={{ fontSize: '18px', lineHeight: 2.05, letterSpacing: '0.08em', wordSpacing: '0.16em' }}
          >
            <p className="mb-4">
              Visual crowding decreases when letters have distinct shapes and generous breathing room between lines.
            </p>
            <p>
              Left-aligned text, warm cream contrast, and optional audio highlighting help readers track every line smoothly without losing their place.
            </p>
          </div>

          <ul className="space-y-1.5 px-5 py-4 text-xs text-slate-300">
            <li>• Lexend / OpenDyslexic sans-serif letterforms</li>
            <li>• 18px+ size, 2.05× line height, wider letter/word spacing</li>
            <li>• Left-aligned (ragged right) for predictable line anchors</li>
            <li>• Soft warm cream tint (#FEFCE8) reducing glare</li>
          </ul>
        </article>
      </div>
    </div>
  );
}
