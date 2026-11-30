import { useState } from 'react';
import Navbar from './components/Navbar';
import ReadingStudio from './components/ReadingStudio';

export default function App() {
  const [activeTab, setActiveTab] = useState('studio');
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar activeTab={activeTab} onChangeTab={setActiveTab} />
      <main><ReadingStudio /></main>
    </div>
  );
}
