import { useState } from 'react';
import { SAMPLE_TEXTS } from '../data/courseContent';

export default function ReadingStudio() {
  const [rawText, setRawText] = useState(SAMPLE_TEXTS.hci.content);
  return (
    <div className="mx-auto max-w-5xl p-6">
      <textarea value={rawText} onChange={(e) => setRawText(e.target.value)} rows={4} className="w-full rounded-xl border border-slate-700 bg-slate-900 p-3 text-sm text-white" />
      <div className="mt-4 rounded-xl bg-[#FEFCE8] p-6 text-lg leading-loose text-slate-900">{rawText}</div>
    </div>
  );
}
