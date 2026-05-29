import React, { useState } from 'react';

export default function AgentMarketplace() {
  const [models, setModels] = useState([
    { id: 1, name: 'AuraNLP v4.1', type: 'Language Matrix', state: 'Active Cluster', throughput: '1.2M tokens/s', cost: '$0.002/k' },
    { id: 2, name: 'VisionCore Nexus', type: 'Spatial Analytics', state: 'Standby Fleet', throughput: '450 frames/s', cost: '$0.015/img' },
    { id: 3, name: 'QuantumPredictive', type: 'Algorithmic Financials', state: 'Staged', throughput: '8.9B operations/s', cost: '$0.12/compute' }
  ]);

  const [formData, setFormData] = useState({ name: '', type: '', throughput: '', cost: '' });
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      setModels(models.map(m => m.id === editingId ? { ...m, ...formData } : m));
      setEditingId(null);
    } else {
      setModels([...models, { id: Date.now(), ...formData, state: 'Active Cluster' }]);
    }
    setFormData({ name: '', type: '', throughput: '', cost: '' });
    setShowForm(false);
  };

  const startEdit = (model) => {
    setFormData({ name: model.name, type: model.type, throughput: model.throughput, cost: model.cost });
    setEditingId(model.id);
    setShowForm(true);
  };

  const deleteModel = (id) => {
    setModels(models.filter(m => m.id !== id));
  };

  return (
    <div className="p-8 md:p-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-slate-800 dark:text-white">AI Agent Marketplace</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Deploy, optimize, and hot-swap high-performance artificial intelligence nodes.</p>
        </div>
        <button 
          onClick={() => { setShowForm(!showForm); setEditingId(null); }}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-3.5 rounded-2xl shadow-lg shadow-indigo-600/20 transition-all text-sm flex items-center space-x-2"
        >
          <span>{showForm ? 'Close Terminal' : 'Provision New Agent'}</span>
        </button>
      </div>

      {/* Dynamic Action Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="mb-10 p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-3xl grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div>
            <label className="block text-[10px] font-bold tracking-wider text-slate-400 uppercase mb-2">Agent Name</label>
            <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/5 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="e.g. CyberNet v2" />
          </div>
          <div>
            <label className="block text-[10px] font-bold tracking-wider text-slate-400 uppercase mb-2">Matrix Type</label>
            <input type="text" required value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})} className="w-full bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/5 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="e.g. Neural Link" />
          </div>
          <div>
            <label className="block text-[10px] font-bold tracking-wider text-slate-400 uppercase mb-2">Throughput / Cost</label>
            <div className="flex space-x-2">
              <input type="text" required value={formData.throughput} onChange={e => setFormData({...formData, throughput: e.target.value})} className="w-1/2 bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/5 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Speed" />
              <input type="text" required value={formData.cost} onChange={e => setFormData({...formData, cost: e.target.value})} className="w-1/2 bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/5 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Cost" />
            </div>
          </div>
          <button type="submit" className="w-full bg-slate-900 dark:bg-white text-white dark:text-black font-bold py-3 rounded-xl text-sm hover:opacity-90 transition-all">
            {editingId ? 'Apply Amendments' : 'Execute Cluster Inject'}
          </button>
        </form>
      )}

      {/* Grid Display */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {models.map((m) => (
          <div key={m.id} className="bg-white/80 dark:bg-slate-900/40 backdrop-blur-md border border-slate-200/60 dark:border-white/10 rounded-3xl p-6 shadow-sm flex flex-col justify-between group relative overflow-hidden">
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-bold tracking-wider px-3 py-1 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-full">{m.type}</span>
                <div className="flex space-x-1.5 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => startEdit(m)} className="p-1.5 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                  </button>
                  <button onClick={() => deleteModel(m.id)} className="p-1.5 text-slate-400 hover:text-red-500 transition-all">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-1">{m.name}</h3>
              <p className="text-xs text-slate-400 dark:text-slate-500 mb-6">{m.state}</p>
              
              <div className="space-y-2 border-t border-slate-100 dark:border-white/5 pt-4">
                <div className="flex justify-between text-xs"><span className="text-slate-400">Throughput:</span><span className="font-bold">{m.throughput}</span></div>
                <div className="flex justify-between text-xs"><span className="text-slate-400">Resource Expense:</span><span className="font-bold text-indigo-600 dark:text-indigo-400">{m.cost}</span></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}