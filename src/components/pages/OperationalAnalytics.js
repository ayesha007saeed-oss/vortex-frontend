import React from 'react';

export default function OperationalAnalytics() {
  return (
    <div className="p-8 md:p-12">
      <div className="mb-10">
        <h1 className="text-4xl font-black tracking-tight text-slate-800 dark:text-white">Live Analytics</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">High-fidelity compute cluster instrumentation, error rates, and load vectors.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white/80 dark:bg-slate-900/40 border border-slate-200/60 dark:border-white/10 rounded-[2rem] p-6 shadow-sm">
          <h3 className="text-sm font-bold tracking-wider text-slate-400 uppercase mb-6">Cluster Node Memory Distribution</h3>
          <div className="flex justify-between items-end h-36 gap-2">
            {[30, 80, 45, 60, 90, 20, 70, 50, 85, 40].map((h, i) => (
              <div key={i} className="w-full bg-slate-200 dark:bg-slate-800 rounded-md overflow-hidden h-full flex flex-col justify-end">
                <div className="bg-violet-500 w-full" style={{ height: `${h}%` }}></div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white/80 dark:bg-slate-900/40 border border-slate-200/60 dark:border-white/10 rounded-[2rem] p-6 shadow-sm">
          <h3 className="text-sm font-bold tracking-wider text-slate-400 uppercase mb-6">Error Deflection Optimization</h3>
          <div className="space-y-4">
            {['API Gateways', 'Database Relays', 'Orchestration Bus'].map((label, idx) => (
              <div key={idx}>
                <div className="flex justify-between text-xs mb-1 font-semibold"><span>{label}</span><span className="text-indigo-600 dark:text-indigo-400">{(idx + 1) * 31}% Operational Capacity</span></div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-indigo-600 h-full rounded-full" style={{ width: `${(idx + 1) * 31}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}