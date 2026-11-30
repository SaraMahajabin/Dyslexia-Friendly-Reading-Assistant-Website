import { useState } from 'react';
import Navbar from './components/Navbar';
import ReadingStudio from './components/ReadingStudio';
import BeforeAfterCompare from './components/BeforeAfterCompare';
import ExperimentMode from './components/ExperimentMode';
import CourseResearch from './components/CourseResearch';

export default function App() {
  const [activeTab, setActiveTab] = useState('studio');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar activeTab={activeTab} onChangeTab={setActiveTab} />
      <main>
        {activeTab === 'studio' && <ReadingStudio />}
        {activeTab === 'compare' && <BeforeAfterCompare />}
        {activeTab === 'experiment' && <ExperimentMode />}
        {activeTab === 'research' && <CourseResearch />}
      </main>
    </div>
  );
}
