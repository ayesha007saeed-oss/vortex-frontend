import React, { useState } from 'react';

export default function LedgerFinancials() {
  const [actions, setActions] = useState([
    { id: 1, tx: 'TX-9041284', date: 'May 28, 2026', scope: 'AuraNLP Procurement', cost: '-$450.00', status: 'Settled' },
    { id: 2, tx: 'TX-8194012', date: 'May 26, 2026', scope: 'Node Pool Expansion', cost: '-$1,200.00', status: 'Settled' },
    { id: 3, tx: 'TX-1049204', date: 'May 25, 2026', scope: 'System Core Inflow', cost: '+$8,500.00', status: 'Completed' }
  ]);

  const [formData, setFormData] = useState({ scope: '', cost: '', status: 'Completed' });
  const [showAddForm, setShowAddForm] = useState(false);

  const addTransaction = (e) => {
    e.preventDefault();
    const randomHash = 'TX-' + Math.floor(1000000 + Math.random() * 9000000);
    const currentDate = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    
    setActions([{ id: Date.now(), tx: randomHash, date: currentDate, ...formData }, ...actions]);
    setFormData({ scope: '', cost: '', status: 'Completed' });
    setShowAddForm(false);
  };

  const removeTransaction = (id) => {
    setActions(actions.filter(a => a.id !== id));
  };

  return (
    <div className="p-8 md:p-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-slate-800 dark:text-white">Financial Ledger</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Audited cryptographic transaction streams and processing expense trails.</p>
        </div>
        <button 
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-slate-900 dark:bg-white text-white dark:text-black font-bold px-5 py-3 rounded-xl text-sm transition-all shadow-md"
        >
          {showAddForm ? 'Cancel Entry' : 'Log Matrix Transfer'}
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={addTransaction} className="mb-8 p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-2xl flex flex-wrap gap-4 items-end">
          <div className="flex-1 min-w-[200px]">
            <input type="text" required value={formData.scope} onChange={e => setFormData({...formData, scope: e.target.value})} className="w-full bg-slate-50 dark:bg-black/10 border border-slate-200 dark:border-white/5 rounded-xl px-4 py-2.5 text-sm" placeholder="Scope / Purpose" />
          </div>
          <div className="w-40">
            <input type="text" required value={formData.cost} onChange={e => setFormData({...formData, cost: e.target.value})} className="w-full bg-slate-50 dark:bg-black/10 border border-slate-200 dark:border-white/5 rounded-xl px-4 py-2.5 text-sm" placeholder="e.g. -$240 or +$500" />
          </div>
          <button type="submit" className="bg-indigo-600 text-white font-bold px-6 py-2.5 rounded-xl text-sm">Commit</button>
        </form>
      )}

      <div className="bg-white/80 dark:bg-slate-900/40 border border-slate-200/60 dark:border-white/10 rounded-[2rem] overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-100/80 dark:bg-slate-900 border-b border-slate-200 dark:border-white/10 text-xs font-bold tracking-wider text-slate-400 uppercase">
                <th className="p-5">TRANSACTION HASH</th>
                <th className="p-5">DATE RECORDED</th>
                <th className="p-5">SCOPE MAPPING</th>
                <th className="p-5">STATUS</th>
                <th className="p-5 text-right">METRIC SHIFT</th>
                <th className="p-5 text-center">TERMINATE</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5 text-sm">
              {actions.map((a) => (
                <tr key={a.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/20 transition-colors">
                  <td className="p-5 font-mono font-bold text-indigo-600 dark:text-indigo-400">{a.tx}</td>
                  <td className="p-5 text-slate-500 dark:text-slate-400">{a.date}</td>
                  <td className="p-5 font-semibold">{a.scope}</td>
                  <td className="p-5"><span className="px-2.5 py-1 text-xs font-bold bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 rounded-full">{a.status}</span></td>
                  <td className={`p-5 text-right font-bold ${a.cost.startsWith('+') ? 'text-emerald-500' : 'text-slate-800 dark:text-white'}`}>{a.cost}</td>
                  <td className="p-5 text-center">
                    <button onClick={() => removeTransaction(a.id)} className="text-slate-400 hover:text-red-500 transition-colors">
                      <svg className="w-4 h-4 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}