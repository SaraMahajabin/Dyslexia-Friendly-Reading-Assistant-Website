import { useState } from 'react';
import { Play } from 'lucide-react';

export default function ExperimentMode() {
  const [participantId, setParticipantId] = useState('P01');
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <h2 className="text-2xl font-extrabold text-white">A/B Experiment Setup</h2>
      <p className="mt-2 text-sm text-slate-400">Participant: {participantId}</p>
      <button type="button" className="mt-4 inline-flex items-center gap-2 rounded-xl bg-teal-400 px-4 py-2 text-sm font-bold text-slate-950">
        <Play className="h-4 w-4" /> Start
      </button>
    </div>
  );
}
