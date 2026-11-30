import { BookOpen, Columns2, FlaskConical, GraduationCap } from 'lucide-react';

const TABS = [
  { id: 'studio', label: 'Reading Studio', icon: BookOpen },
  { id: 'compare', label: 'Before / After', icon: Columns2 },
  { id: 'experiment', label: 'A/B Experiment', icon: FlaskConical },
  { id: 'research', label: 'HCI Course Map', icon: GraduationCap },
];

export default function Navbar({ activeTab, onChangeTab }) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-indigo-500 text-base font-extrabold text-slate-950 shadow-lg shadow-teal-500/20 sm:h-10 sm:w-10 sm:text-lg">
              DE
            </div>
            <div>
              <h1 className="text-sm font-extrabold tracking-tight text-white sm:text-base">
                Dyslex<span className="text-teal-400">Ease</span>
              </h1>
              <p className="text-[11px] text-slate-400 sm:text-xs">
                Assistive Reading &amp; HCI Usability Lab
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-300 lg:hidden">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            WCAG AA
          </div>
        </div>

        <nav
          aria-label="Primary"
          className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-0.5 sm:justify-start lg:mx-0 lg:overflow-visible lg:pb-0"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onChangeTab(tab.id)}
                className={`inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-semibold transition-all sm:px-4 sm:text-sm ${
                  active
                    ? 'bg-teal-400 text-slate-950 shadow-md shadow-teal-400/25'
                    : 'bg-slate-900/60 text-slate-300 hover:bg-slate-800/80 hover:text-white lg:bg-transparent'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-300 lg:inline-flex">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          WCAG AA · Client-Side Only
        </div>
      </div>
    </header>
  );
}
