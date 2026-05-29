import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleAuth = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-200/40 dark:bg-indigo-900/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-pink-200/30 dark:bg-purple-900/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="bg-white/80 dark:bg-slate-900/40 backdrop-blur-2xl border border-slate-200/80 dark:border-white/10 shadow-2xl rounded-[2.5rem] p-10 md:p-14 max-w-md w-full relative z-10 transition-all">
        <div className="mb-8">
          <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white font-black mb-4 shadow-xl shadow-indigo-600/20">V</div>
          <h2 className="text-3xl font-black tracking-tight text-slate-800 dark:text-white">Initialize Hub</h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">Authenticate node connection to access system matrices.</p>
        </div>

        <form onSubmit={handleAuth} className="space-y-5">
          <div>
            <label className="block text-xs font-bold tracking-wider text-slate-400 dark:text-slate-500 uppercase mb-2">OPERATOR EMAIL</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full bg-slate-100 dark:bg-black/20 border border-slate-200/60 dark:border-white/5 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm transition-all" placeholder="ayesha@vortex.io" />
          </div>

          <div>
            <label className="block text-xs font-bold tracking-wider text-slate-400 dark:text-slate-500 uppercase mb-2">SECURITY ACCESS CODE</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required className="w-full bg-slate-100 dark:bg-black/20 border border-slate-200/60 dark:border-white/5 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm transition-all" placeholder="••••••••" />
          </div>

          <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-indigo-600/20 transition-all flex items-center justify-center space-x-2">
            <span>Establish Connection</span>
          </button>
        </form>

        <p className="mt-8 text-center text-xs text-slate-500 dark:text-slate-400">
          New terminal request? <Link to="/signup" className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline">Provision account</Link>
        </p>
      </div>
    </div>
  );
}