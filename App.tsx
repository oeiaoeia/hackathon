
import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Overview from './views/Overview';
import CommHub from './views/CommHub';
import { View } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.OVERVIEW);

  const handleViewChange = (view: View) => {
    setCurrentView(view);
    // In a real app with HashRouter we would also navigate
  };

  return (
    <HashRouter>
      <div className="flex h-screen w-full overflow-hidden bg-background-light dark:bg-background-dark">
        <Sidebar currentView={currentView} onViewChange={handleViewChange} />
        
        <main className="flex-1 overflow-y-auto no-scrollbar">
          {/* Mock routing based on state since we use a single page for demo simplicity */}
          {currentView === View.OVERVIEW && <Overview />}
          {currentView === View.COMM_HUB && <CommHub />}
          
          {/* Fallback for other views */}
          {![View.OVERVIEW, View.COMM_HUB].includes(currentView) && (
            <div className="flex h-full flex-col items-center justify-center p-10 text-center animate-in fade-in zoom-in-95 duration-500">
              <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-slate-100 dark:bg-surface-dark">
                <span className="material-symbols-outlined text-5xl text-slate-300">construction</span>
              </div>
              <h2 className="text-2xl font-black">{currentView.replace('-', ' ')} View</h2>
              <p className="mt-2 text-slate-500">This section is currently under construction. Please check the Overview or Comm Hub.</p>
              <button 
                onClick={() => setCurrentView(View.OVERVIEW)}
                className="mt-8 rounded-xl bg-primary px-8 py-3 font-bold text-white shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95"
              >
                Back to Overview
              </button>
            </div>
          )}
        </main>
      </div>
    </HashRouter>
  );
};

export default App;
