
import React from 'react';
import { LineChart, Line, ResponsiveContainer, YAxis } from 'recharts';

const data = [
  { value: 120 },
  { value: 118 },
  { value: 122 },
  { value: 119 },
  { value: 118 },
  { value: 117 },
  { value: 118 },
];

const VitalsCard: React.FC = () => {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 dark:bg-surface-dark dark:ring-white/5 transition-all hover:shadow-md">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-bold text-slate-900 dark:text-white">Health Vitals</h3>
        <span className="material-symbols-outlined text-slate-400">ecg_heart</span>
      </div>
      
      <div className="flex items-end gap-2 mb-2">
        <span className="text-4xl font-black text-slate-900 dark:text-white">118/78</span>
        <span className="mb-1 text-sm font-medium text-slate-500">mmHg</span>
      </div>
      
      <p className="text-sm text-green-500 flex items-center gap-1">
        <span className="material-symbols-outlined text-sm">trending_down</span>
        -2% vs last week
      </p>

      <div className="mt-4 h-12 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke="#137fec" 
              strokeWidth={3} 
              dot={false} 
              animationDuration={2000}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-surface-darker">
        <div className="h-full w-3/4 bg-primary rounded-full"></div>
      </div>
      
      <p className="mt-2 text-[10px] text-slate-400 text-right uppercase tracking-wider font-bold">Last checked: 2h ago</p>
    </div>
  );
};

export default VitalsCard;
