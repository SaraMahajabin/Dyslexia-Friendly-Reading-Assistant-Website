import { BookOpen, Columns2, FlaskConical, GraduationCap } from 'lucide-react';

const TABS = [
  { id: 'studio', label: 'Reading Studio', icon: BookOpen },
  { id: 'compare', label: 'Before / After', icon: Columns2 },
  { id: 'experiment', label: 'A/B Experiment', icon: FlaskConical },
  { id: 'research', label: 'HCI Course Map', icon: GraduationCap },
];

export default function Navbar({ activeTab, onChangeTab }) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-indigo-500 text-lg font-extrabold text-slate-950 shadow-lg shadow-teal-500/20">
            DE
          </div>
          <div>
            <h1 className="text-base font-extrabold tracking-tight text-white">
              Dyslex<span className="text-teal-400">Ease</span>
            </h1>
            <p className="text-xs text-slate-400">
              Assistive Reading &amp; HCI Usability Lab
            </p>
          </div>
        </div>

        <nav aria-label="Primary" className="flex flex-wrap gap-1.5">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onChangeTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? 'bg-teal-400 text-slate-950 shadow-md shadow-teal-400/25'
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" />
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
