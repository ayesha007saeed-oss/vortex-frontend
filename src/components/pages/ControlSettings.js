import React from 'react';

export default function ControlSettings() {
  return (
    <div className="p-8 md:p-12">
      <div className="mb-10">
        <h1 className="text-4xl font-black tracking-tight text-slate-800 dark:text-white">Control Deck</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Configure global parameters, developer access tokens, and cluster controls.</p>
      </div>

      <div className="bg-white/80 dark:bg-slate-900/40 border border-slate-200/60 dark:border-white/10 rounded-[2rem] p-8 max-w-2xl shadow-sm">
        <h3 className="text-xl font-bold mb-6">Security Clearance Matrix</h3>
        <div className="space-y-6">
          <div className="flex justify-between items-center p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200/60 dark:border-white/5">
            <div>
              <p className="text-sm font-bold">2FA Terminal Verification</p>
              <p className="text-xs text-slate-400 mt-0.5">Enforce biometrics authorization checks on node changes.</p>
            </div>
            <div className="w-11 h-6 bg-indigo-600 rounded-full p-1 cursor-pointer flex justify-end"><div className="bg-white w-4 h-4 rounded-full shadow-md"></div></div>
          </div>

          <div className="flex justify-between items-center p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200/60 dark:border-white/5">
            <div>
              <p className="text-sm font-bold">Anonymous Relay Routing</p>
              <p className="text-xs text-slate-400 mt-0.5">Mask computing footprints via multi-hop enterprise proxies.</p>
            </div>
            <div className="w-11 h-6 bg-slate-300 dark:bg-slate-800 rounded-full p-1 cursor-pointer flex justify-start"><div className="bg-white w-4 h-4 rounded-full shadow-md"></div></div>
          </div>
        </div>
      </div>
    </div>
  );
}