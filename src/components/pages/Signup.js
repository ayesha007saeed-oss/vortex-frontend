import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-70"></div>

      <div className="bg-white/80 dark:bg-slate-900/40 backdrop-blur-2xl border border-slate-200/80 dark:border-white/10 shadow-2xl rounded-[2.5rem] p-10 md:p-14 max-w-md w-full relative z-10">
        <div className="mb-8">
          <h2 className="text-3xl font-black tracking-tight text-slate-800 dark:text-white">Provision Node</h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">Register corporate encryption credentials into Vortex cloud.</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-5">
          <div>
            <label className="block text-xs font-bold tracking-wider text-slate-400 dark:text-slate-500 uppercase mb-2">OPERATOR NAME</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} required className="w-full bg-slate-100 dark:bg-black/20 border border-slate-200/60 dark:border-white/5 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm transition-all" placeholder="Ayesha Saeed" />
          </div>

          <div>
            <label className="block text-xs font-bold tracking-wider text-slate-400 dark:text-slate-500 uppercase mb-2">SECURE EMAIL ARCHIVE</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full bg-slate-100 dark:bg-black/20 border border-slate-200/60 dark:border-white/5 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm transition-all" placeholder="ayesha@vortex.io" />
          </div>

          <div>
            <label className="block text-xs font-bold tracking-wider text-slate-400 dark:text-slate-500 uppercase mb-2">MASTER ACCESS PASSPHRASE</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required className="w-full bg-slate-100 dark:bg-black/20 border border-slate-200/60 dark:border-white/5 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm transition-all" placeholder="••••••••" />
          </div>

          <button type="submit" className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-indigo-600/10 transition-all">
            Authorize New Terminal
          </button>
        </form>

        <p className="mt-8 text-center text-xs text-slate-500 dark:text-slate-400">
          Already verified? <Link to="/" className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline">Initialize session</Link>
        </p>
      </div>
    </div>
  );
}