
import React from 'react';
import { View } from '../types';
import { CARE_CIRCLES } from '../constants';

interface SidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange }) => {
  const navItems = [
    { id: View.OVERVIEW, label: 'Overview', icon: 'grid_view' },
    { id: View.TIMELINE, label: 'Timeline', icon: 'calendar_month' },
    { id: View.MEDICATIONS, label: 'Medications', icon: 'medication' },
    { id: View.CARE_TEAM, label: 'Care Team', icon: 'groups' },
    { id: View.COMM_HUB, label: 'Comm Hub', icon: 'forum' },
    { id: View.REPORTS, label: 'Reports', icon: 'description' },
  ];

  return (
    <aside className="hidden w-72 flex-col border-r border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-surface-darker lg:flex shrink-0">
      <div className="mb-10 flex items-center gap-3 px-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-lg shadow-primary/20">
          <span className="material-symbols-outlined text-2xl fill-icon">local_hospital</span>
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight">CarePulse</h1>
          <p className="text-[10px] text-primary/80 font-bold uppercase tracking-widest">Plan. Track. Live.</p>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={`flex items-center gap-3 rounded-xl px-4 py-3 transition-all ${
              currentView === item.id
                ? 'bg-primary/10 text-primary'
                : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-text-secondary dark:hover:bg-card-hover dark:hover:text-white'
            }`}
          >
            <span className={`material-symbols-outlined ${currentView === item.id ? 'fill-icon' : ''}`}>
              {item.icon}
            </span>
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto border-t border-slate-200 pt-6 dark:border-slate-800">
        <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Care Circles</h3>
        <div className="flex flex-col gap-2">
          {CARE_CIRCLES.map((circle) => (
            <button
              key={circle.id}
              className={`group flex w-full items-center justify-between rounded-xl p-2 transition-all hover:bg-slate-100 dark:hover:bg-card-hover ${
                circle.active ? 'bg-slate-50 dark:bg-surface-dark' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <img
                  src={circle.avatar}
                  alt={circle.name}
                  className="h-9 w-9 rounded-full ring-2 ring-transparent group-hover:ring-primary/30 transition-all"
                />
                <div className="text-left">
                  <p className="text-sm font-bold">{circle.name}</p>
                  <p className="text-[11px] text-slate-500 dark:text-text-secondary">{circle.role}</p>
                </div>
              </div>
              {circle.active && (
                <span className="material-symbols-outlined text-primary text-lg fill-icon">check_circle</span>
              )}
            </button>
          ))}
          <button className="flex w-full items-center gap-3 rounded-xl border border-dashed border-slate-300 p-2 text-slate-400 hover:border-primary hover:text-primary dark:border-slate-700 dark:hover:border-primary transition-colors">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 dark:bg-surface-dark">
              <span className="material-symbols-outlined text-sm">add</span>
            </div>
            <span className="text-xs font-medium">Add Dependent</span>
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
