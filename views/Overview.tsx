
import React, { useState, useEffect } from 'react';
import VitalsCard from '../components/VitalsCard';
import { MOCK_MEDICATIONS } from '../constants';
import { geminiService } from '../services/geminiService';

const Overview: React.FC = () => {
  const [tip, setTip] = useState("Taking Vitamin D with healthy fats improves absorption!");
  const [isLoadingTip, setIsLoadingTip] = useState(false);

  useEffect(() => {
    const fetchTip = async () => {
      setIsLoadingTip(true);
      const newTip = await geminiService.getHealthTips(MOCK_MEDICATIONS);
      setTip(newTip);
      setIsLoadingTip(false);
    };
    fetchTip();
  }, []);

  return (
    <div className="mx-auto max-w-5xl space-y-8 p-6 lg:p-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-text-secondary">Wednesday, Oct 24</p>
          <h2 className="mt-1 text-3xl font-black tracking-tight text-slate-900 dark:text-white md:text-4xl">Good Morning, Sarah</h2>
          <p className="mt-2 text-slate-600 dark:text-text-secondary">Here is your care schedule for today. You're doing great!</p>
        </div>
        <div className="flex gap-2">
          <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-600 shadow-sm ring-1 ring-slate-200 transition-transform hover:scale-110 hover:text-primary dark:bg-surface-dark dark:text-slate-300 dark:ring-white/10">
            <span className="material-symbols-outlined">notifications</span>
          </button>
        </div>
      </header>

      {/* Alert */}
      <div className="relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 dark:bg-surface-dark dark:ring-white/5">
        <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-red-500/10 to-transparent"></div>
        <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex gap-4">
            <div className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-500/20 dark:text-red-400">
              <span className="material-symbols-outlined">warning</span>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white">Missed Dose: Lisinopril</h3>
              <p className="text-sm text-slate-600 dark:text-text-secondary">You missed your 8:30 AM dose. Would you like to log it now?</p>
            </div>
          </div>
          <button className="flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-bold text-white shadow-xl shadow-slate-900/20 transition-all hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200">
            <span className="material-symbols-outlined text-[1.25rem] fill-icon">check_circle</span>
            <span>Log Dose Now</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-8">
          <section>
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Today's Timeline</h3>
              <button className="text-sm font-medium text-primary hover:underline">View Calendar</button>
            </div>
            <div className="mt-6 space-y-6">
              <div className="relative ml-2 border-l-2 border-slate-200 pl-6 pb-2 dark:border-slate-800">
                <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full border-4 border-white bg-primary dark:border-background-dark"></div>
                <div className="mb-4 flex items-center gap-2 text-slate-500 dark:text-text-secondary">
                  <span className="material-symbols-outlined text-lg">wb_sunny</span>
                  <span className="text-[10px] font-black uppercase tracking-widest">Morning Routine</span>
                </div>
                {MOCK_MEDICATIONS.filter(m => m.time.includes('AM')).map(med => (
                  <div key={med.id} className="group relative mb-4 flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition-all hover:-translate-y-1 hover:shadow-md dark:bg-surface-dark dark:ring-white/5">
                    <div className="flex items-start justify-between">
                      <div className="flex gap-4">
                        <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400">
                          <span className="material-symbols-outlined fill-icon">pill</span>
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 dark:text-white">{med.name}</h4>
                          <p className="text-sm text-slate-500 dark:text-text-secondary">{med.time} • {med.instruction}</p>
                        </div>
                      </div>
                      <div className={`rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest ${
                        med.status === 'taken' ? 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400' :
                        med.status === 'missed' ? 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400' :
                        'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                      }`}>
                        {med.status}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <VitalsCard />

          <div>
            <h3 className="mb-4 text-lg font-bold">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Log Dose', icon: 'add_circle', color: 'bg-primary text-white shadow-primary/20' },
                { label: 'Refill RX', icon: 'local_pharmacy', color: 'bg-white dark:bg-surface-dark text-slate-700 dark:text-slate-300' },
                { label: 'Message Dr.', icon: 'chat', color: 'bg-white dark:bg-surface-dark text-slate-700 dark:text-slate-300' },
                { label: 'Symptom', icon: 'clinical_notes', color: 'bg-white dark:bg-surface-dark text-slate-700 dark:text-slate-300' }
              ].map((action, i) => (
                <button
                  key={i}
                  className={`flex flex-col items-center justify-center gap-3 rounded-2xl p-4 shadow-sm ring-1 ring-slate-200 dark:ring-white/5 transition-all hover:scale-[1.05] hover:shadow-md active:scale-95 ${action.color}`}
                >
                  <span className="material-symbols-outlined text-3xl">{action.icon}</span>
                  <span className="text-xs font-bold uppercase tracking-widest">{action.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-primary/10 to-transparent p-6 shadow-sm ring-1 ring-slate-200 dark:bg-surface-dark dark:ring-white/5">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
                <span className="material-symbols-outlined fill-icon">lightbulb</span>
              </div>
              <div>
                <h3 className="font-bold mb-1">AI Health Tip</h3>
                <p className="text-sm text-slate-600 dark:text-text-secondary leading-relaxed">
                  {isLoadingTip ? "Generating personal tip..." : tip}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overview;
