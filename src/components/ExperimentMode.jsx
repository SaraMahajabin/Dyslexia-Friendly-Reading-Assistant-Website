import { useState } from 'react';
import { BarChart3, CheckCircle2, Download, Play, RotateCcw, Trash2 } from 'lucide-react';
import { EXPERIMENT_PASSAGES, SUS_QUESTIONS } from '../data/courseContent';
import { computeStudyStats } from '../utils/stats';

const RESULTS_KEY = 'dyslexease_experiment_logs_v1';

function computeSusScore(answers) {
  let sum = 0;
  for (let i = 0; i < 10; i++) {
    const val = answers[i] ?? 3;
    sum += i % 2 === 0 ? val - 1 : 5 - val;
  }
  return sum * 2.5;
}

export default function ExperimentMode() {
  const [step, setStep] = useState('intro'); // intro | trial1 | quiz1 | trial2 | quiz2 | sus | results
  const [participantId, setParticipantId] = useState('P01');
  const [order, setOrder] = useState('standard-first'); // standard-first | assisted-first
  const [trialStart, setTrialStart] = useState(0);

  const [metrics, setMetrics] = useState({
    standardTimeSec: 0,
    standardWpm: 0,
    standardAcc: 0,
    assistedTimeSec: 0,
    assistedWpm: 0,
    assistedAcc: 0,
  });

  const [quizAnswers, setQuizAnswers] = useState({});
  const [susAnswers, setSusAnswers] = useState(() => Array(10).fill(4));
  const [savedLogs, setSavedLogs] = useState(() => {
    try {
      const raw = localStorage.getItem(RESULTS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const firstCondition = order === 'standard-first' ? 'standard' : 'assisted';
  const secondCondition = order === 'standard-first' ? 'assisted' : 'standard';
  const firstPassage = EXPERIMENT_PASSAGES.A;
  const secondPassage = EXPERIMENT_PASSAGES.B;

  const goToStep = (nextStep) => {
    setStep(nextStep);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const beginExperiment = () => {
    setQuizAnswers({});
    setTrialStart(performance.now());
    goToStep('trial1');
  };

  const finishReadingTrial = (trialNum) => {
    const elapsedSec = Math.max(2, (performance.now() - trialStart) / 1000);
    const passage = trialNum === 1 ? firstPassage : secondPassage;
    const condition = trialNum === 1 ? firstCondition : secondCondition;
    const words = passage.text.trim().split(/\s+/).length;
    const wpm = Math.round((words / elapsedSec) * 60);

    setMetrics((prev) => ({
      ...prev,
      [`${condition}TimeSec`]: Number(elapsedSec.toFixed(1)),
      [`${condition}Wpm`]: wpm,
    }));
    setQuizAnswers({});
    goToStep(trialNum === 1 ? 'quiz1' : 'quiz2');
  };

  const submitQuiz = (trialNum) => {
    const passage = trialNum === 1 ? firstPassage : secondPassage;
    const condition = trialNum === 1 ? firstCondition : secondCondition;
    let correctCount = 0;
    passage.questions.forEach((q, idx) => {
      if (quizAnswers[idx] === q.correct) correctCount += 1;
    });
    const accuracy = Math.round((correctCount / passage.questions.length) * 100);

    setMetrics((prev) => ({
      ...prev,
      [`${condition}Acc`]: accuracy,
    }));

    if (trialNum === 1) {
      setTrialStart(performance.now());
      goToStep('trial2');
    } else {
      goToStep('sus');
    }
  };

  const submitSus = () => {
    const susScore = computeSusScore(susAnswers);
    const entry = {
      id: participantId || 'Anon',
      order,
      ...metrics,
      susScore,
      timestamp: new Date().toISOString(),
    };
    const updated = [entry, ...savedLogs];
    setSavedLogs(updated);
    try {
      localStorage.setItem(RESULTS_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage error
    }
    goToStep('results');
  };

  const exportCsv = () => {
    if (savedLogs.length === 0) return;
    const headers = [
      'participant_id',
      'order',
      'standard_time_sec',
      'standard_wpm',
      'standard_accuracy_pct',
      'assisted_time_sec',
      'assisted_wpm',
      'assisted_accuracy_pct',
      'sus_score',
      'timestamp',
    ];
    const rows = savedLogs.map((l) =>
      [
        l.id,
        l.order,
        l.standardTimeSec,
        l.standardWpm,
        l.standardAcc,
        l.assistedTimeSec,
        l.assistedWpm,
        l.assistedAcc,
        l.susScore,
        l.timestamp,
      ].join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'dyslexease_hci_experiment.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const renderPassageBox = (passage, condition) => {
    const isAssisted = condition === 'assisted';
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-400">
            {isAssisted ? 'Condition B: DyslexEase Format' : 'Condition A: Standard Web Format'}
          </span>
          <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
            Timer Running · Read carefully for comprehension
          </span>
        </div>

        <div
          className={isAssisted ? 'font-lexend rounded-xl bg-[#FEFCE8] p-6 text-slate-900' : 'rounded-xl bg-white p-6 text-black'}
          style={
            isAssisted
              ? { fontSize: '19px', lineHeight: 2.1, letterSpacing: '0.07em', wordSpacing: '0.14em' }
              : { fontFamily: 'Times New Roman, serif', fontSize: '14px', lineHeight: 1.4, textAlign: 'justify' }
          }
        >
          <h3 className="mb-3 font-bold">{passage.title}</h3>
          <p>{passage.text}</p>
        </div>

        <button
          type="button"
          onClick={() => finishReadingTrial(step === 'trial1' ? 1 : 2)}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-teal-400 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-teal-300"
        >
          <CheckCircle2 className="h-4 w-4" />
          I Finished Reading — Start Questions
        </button>
      </div>
    );
  };

  const renderQuizBox = (passage, trialNum) => (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <h3 className="mb-4 text-lg font-bold text-white">
        Comprehension Check ({passage.title})
      </h3>
      <div className="space-y-5">
        {passage.questions.map((item, qIdx) => (
          <div key={qIdx} className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
            <p className="mb-2.5 text-sm font-semibold text-slate-200">
              {qIdx + 1}. {item.q}
            </p>
            <div className="space-y-2">
              {item.options.map((opt, oIdx) => (
                <label
                  key={oIdx}
                  className="flex min-h-[42px] cursor-pointer items-center gap-3 rounded-lg border border-slate-800/80 bg-slate-900/60 px-3 py-2 text-xs text-slate-300 transition hover:border-teal-400/50 sm:text-sm"
                >
                  <input
                    type="radio"
                    name={`q-${qIdx}`}
                    checked={quizAnswers[qIdx] === oIdx}
                    onChange={() => setQuizAnswers((p) => ({ ...p, [qIdx]: oIdx }))}
                    className="h-4 w-4 shrink-0 accent-teal-400"
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => submitQuiz(trialNum)}
        className="mt-5 rounded-xl bg-teal-400 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-teal-300"
      >
        Submit Answers &amp; Continue →
      </button>
    </div>
  );

  const stats = computeStudyStats(savedLogs);

  const clearLogs = () => {
    setSavedLogs([]);
    try {
      localStorage.removeItem(RESULTS_KEY);
    } catch {
      // Ignore storage error
    }
  };

  const renderStudySummary = () => {
    if (!stats) return null;
    const maxWpm = Math.max(stats.meanStdWpm, stats.meanAstWpm, 1);
    return (
      <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900/90 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <BarChart3 className="h-4 w-4 text-teal-400" />
            <span>Aggregate Study Analytics (n = {stats.n})</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-400 hover:underline"
            >
              <Download className="h-3.5 w-3.5" />
              CSV
            </button>
            <button
              type="button"
              onClick={clearLogs}
              className="inline-flex items-center gap-1 text-xs font-semibold text-rose-400 hover:underline"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear
            </button>
          </div>
        </div>

        <div className="space-y-3 text-xs">
          <div>
            <div className="mb-1 flex justify-between text-slate-300">
              <span>Mean Standard UI Speed</span>
              <span className="font-bold text-rose-300">
                {stats.meanStdWpm} WPM · {stats.meanStdAcc}% acc
              </span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-slate-800">
              <div
                style={{ width: `${Math.round((stats.meanStdWpm / maxWpm) * 100)}%` }}
                className="h-full rounded-full bg-rose-400 transition-all"
              />
            </div>
          </div>

          <div>
            <div className="mb-1 flex justify-between text-slate-300">
              <span>Mean DyslexEase UI Speed</span>
              <span className="font-bold text-teal-300">
                {stats.meanAstWpm} WPM · {stats.meanAstAcc}% acc
              </span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-slate-800">
              <div
                style={{ width: `${Math.round((stats.meanAstWpm / maxWpm) * 100)}%` }}
                className="h-full rounded-full bg-teal-400 transition-all"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 border-t border-slate-800 pt-3 text-xs sm:grid-cols-3">
          <div className="rounded-xl bg-slate-950/70 p-3">
            <p className="text-slate-400">Mean SUS Score</p>
            <p className="mt-0.5 text-base font-extrabold text-emerald-400">
              {stats.meanSus} / 100
            </p>
          </div>
          <div className="rounded-xl bg-slate-950/70 p-3">
            <p className="text-slate-400">Paired t-test (WPM Diff)</p>
            <p className="mt-0.5 text-base font-extrabold text-indigo-300">
              {stats.tStat !== null ? `t(${stats.n - 1}) = ${stats.tStat}` : 'Need n ≥ 2'}
            </p>
          </div>
          <div className="rounded-xl bg-slate-950/70 p-3">
            <p className="text-slate-400">Significance (α = 0.05)</p>
            <p
              className={`mt-0.5 text-sm font-extrabold ${
                stats.pValue === null
                  ? 'text-slate-400'
                  : stats.significant
                  ? 'text-emerald-400'
                  : 'text-amber-300'
              }`}
            >
              {stats.pValue === null
                ? 'Run 1 more trial'
                : `p = ${stats.pValue < 0.001 ? '< 0.001' : stats.pValue.toFixed(3)} · ${
                    stats.significant ? 'Reject H₀' : 'Keep H₀'
                  }`}
            </p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <span className="inline-block rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-indigo-300">
          Lecture 4 · Controlled Within-Subjects Experiment
        </span>
        <h2 className="mt-2 text-2xl font-extrabold text-white">
          Reading Speed, Comprehension &amp; SUS Usability Study
        </h2>
        <p className="mt-1 text-sm text-slate-400">
          Run real participants through counterbalanced conditions, compute WPM + accuracy + SUS (0–100), and export CSV for paired t-testing.
        </p>
      </div>

      {step === 'intro' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                Participant ID
              </label>
              <input
                value={participantId}
                onChange={(e) => setParticipantId(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                Counterbalance Order (Controls Order Bias)
              </label>
              <select
                value={order}
                onChange={(e) => setOrder(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              >
                <option value="standard-first">Standard First → DyslexEase Second</option>
                <option value="assisted-first">DyslexEase First → Standard Second</option>
              </select>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4 text-xs leading-relaxed text-slate-300">
            <strong className="text-teal-300">Informed Consent &amp; Procedure:</strong> You will read two short equivalent passages (Passage A &amp; Passage B) under two different visual formats, answer 3 quick questions after each, and rate usability using the 10-item System Usability Scale (SUS). No personal identity is stored externally.
          </div>

          <button
            type="button"
            onClick={beginExperiment}
            className="inline-flex items-center gap-2 rounded-xl bg-teal-400 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-teal-300"
          >
            <Play className="h-4 w-4" />
            Begin Controlled Trial
          </button>
        </div>
      )}

      {step === 'trial1' && renderPassageBox(firstPassage, firstCondition)}
      {step === 'quiz1' && renderQuizBox(firstPassage, 1)}
      {step === 'trial2' && renderPassageBox(secondPassage, secondCondition)}
      {step === 'quiz2' && renderQuizBox(secondPassage, 2)}

      {step === 'sus' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h3 className="mb-1 text-lg font-bold text-white">
            System Usability Scale (SUS) — DyslexEase
          </h3>
          <p className="mb-4 text-xs text-slate-400">
            Rate from 1 (Strongly Disagree) to 5 (Strongly Agree).
          </p>
          <div className="space-y-3">
            {SUS_QUESTIONS.map((q, idx) => (
              <div
                key={idx}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3"
              >
                <span className="max-w-lg text-xs text-slate-200 sm:text-sm">
                  {idx + 1}. {q}
                </span>
                <div className="flex w-full justify-between gap-2 sm:w-auto sm:justify-start">
                  {[1, 2, 3, 4, 5].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() =>
                        setSusAnswers((prev) => {
                          const next = [...prev];
                          next[idx] = val;
                          return next;
                        })
                      }
                      className={`h-10 flex-1 rounded-lg text-xs font-bold transition sm:h-9 sm:w-9 sm:flex-none ${
                        susAnswers[idx] === val
                          ? 'bg-teal-400 text-slate-950'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={submitSus}
            className="mt-5 rounded-xl bg-teal-400 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-teal-300"
          >
            Calculate &amp; Save Results
          </button>
        </div>
      )}

      {step === 'results' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <p className="text-xs font-semibold text-slate-400">Standard UI</p>
              <p className="mt-1 text-2xl font-extrabold text-rose-300">
                {metrics.standardWpm} WPM
              </p>
              <p className="text-xs text-slate-400">
                {metrics.standardTimeSec}s · Accuracy: {metrics.standardAcc}%
              </p>
            </div>

            <div className="rounded-2xl border border-teal-500/30 bg-slate-900 p-5">
              <p className="text-xs font-semibold text-slate-400">DyslexEase UI</p>
              <p className="mt-1 text-2xl font-extrabold text-teal-400">
                {metrics.assistedWpm} WPM
              </p>
              <p className="text-xs text-slate-400">
                {metrics.assistedTimeSec}s · Accuracy: {metrics.assistedAcc}%
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-500/30 bg-slate-900 p-5">
              <p className="text-xs font-semibold text-slate-400">SUS Usability Score</p>
              <p className="mt-1 text-2xl font-extrabold text-emerald-400">
                {savedLogs[0]?.susScore ?? 0} / 100
              </p>
              <p className="text-xs text-slate-400">Benchmark average: 68</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-400"
            >
              <Download className="h-4 w-4" />
              Export All Sessions ({savedLogs.length}) as CSV
            </button>

            <button
              type="button"
              onClick={() => goToStep('intro')}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-4 py-2 text-xs font-bold text-slate-200 hover:border-teal-400"
            >
              <RotateCcw className="h-4 w-4" />
              Run Next Participant
            </button>
          </div>

          {renderStudySummary()}
        </div>
      )}

      {savedLogs.length > 0 && step === 'intro' && renderStudySummary()}
    </div>
  );
}
