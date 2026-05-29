import React, { useState } from 'react';

export default function AssetNodes() {
  const [nodes, setNodes] = useState([
    { id: 1, code: 'NODE-ALPH-01', region: 'Frankfurt, DE', load: 12, health: 'Excellent' },
    { id: 2, code: 'NODE-BETA-02', region: 'Singapore, SG', load: 87, health: 'Heavy Load' },
    { id: 3, code: 'NODE-DELT-03', region: 'Silicon Valley, US', load: 41, health: 'Optimal' }
  ]);

  const [newRegion, setNewRegion] = useState('');

  const injectNode = (e) => {
    e.preventDefault();
    if (!newRegion) return;
    const randomCode = 'NODE-' + ['KHI', 'LHR', 'LON', 'NYC'][Math.floor(Math.random() * 4)] + '-' + Math.floor(10 + Math.random() * 90);
    const randomLoad = Math.floor(10 + Math.random() * 80);
    setNodes([...nodes, {
      id: Date.now(),
      code: randomCode,
      region: newRegion,
      load: randomLoad,
      health: randomLoad > 75 ? 'Heavy Load' : 'Optimal'
    }]);
    setNewRegion('');
  };

  const offlineNode = (id) => {
    setNodes(nodes.filter(n => n.id !== id));
  };

  return (
    <div className="p-8 md:p-12">
      <div className="mb-10">
        <h1 className="text-4xl font-black tracking-tight text-slate-800 dark:text-white">Asset Nodes</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Provisioned decentralized micro-service servers tracking active system workloads.</p>
      </div>

      {/* Modern Inline Cluster Injector */}
      <form onSubmit={injectNode} className="mb-10 max-w-md flex gap-3">
        <input 
          type="text" 
          required 
          value={newRegion} 
          onChange={e => setNewRegion(e.target.value)} 
          className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-2xl px-5 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" 
          placeholder="Enter Regional Server Location (e.g. Karachi, PK)" 
        />
        <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 rounded-2xl text-sm transition-all">
          Deploy Node
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {nodes.map((n) => (
          <div key={n.id} className="bg-white/80 dark:bg-slate-900/40 border border-slate-200/60 dark:border-white/10 rounded-3xl p-6 shadow-sm relative group overflow-hidden">
            <div className="flex justify-between items-center mb-4">
              <p className="font-mono text-xs font-bold text-slate-400">{n.code}</p>
              <button onClick={() => offlineNode(n.id)} className="opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity text-slate-400 hover:text-red-500">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
              </button>
            </div>
            <h3 className="text-xl font-bold mb-1 text-slate-800 dark:text-white">{n.region}</h3>
            
            <div className="mt-6">
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span className="text-slate-400">Workload Threshold</span>
                <span className={n.load > 75 ? 'text-amber-500' : 'text-indigo-600 dark:text-indigo-400'}>{n.load}%</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className={`h-full rounded-full transition-all duration-500 ${n.load > 75 ? 'bg-amber-500' : 'bg-indigo-600'}`} style={{ width: `${n.load}%` }}></div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-100 dark:border-white/5 flex justify-between items-center text-xs">
              <span className="text-slate-400">Diagnostic State:</span>
              <span className={`font-bold ${n.load > 75 ? 'text-amber-500' : 'text-emerald-500'}`}>{n.health}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}