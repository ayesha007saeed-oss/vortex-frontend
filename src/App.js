import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Login from './components/pages/Login';
import DashboardMain from './components/pages/DashboardMain';
import AgentMarketplace from './components/pages/AgentMarketplace';
import LedgerFinancials from './components/pages/LedgerFinancials';
import AssetNodes from './components/pages/AssetNodes';
import Sidebar from './components/Sidebar';

export default function App() {
  // Initialize from localStorage so choice persists on refresh
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark' || !('theme' in localStorage);
  });

  const location = useLocation();

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const isAuthPage = location.pathname === '/' || location.pathname === '/signup';

  return (
    <div className="min-h-screen font-sans transition-colors duration-300 bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="flex h-screen overflow-hidden">
        {/* Pass isDarkMode state and setter explicitly to Sidebar */}
        {!isAuthPage && <Sidebar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />}
        
        <main className="flex-1 overflow-y-auto relative focus:outline-none bg-slate-50 dark:bg-[#070b19]">
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/dashboard" element={<DashboardMain />} />
            <Route path="/marketplace" element={<AgentMarketplace />} />
            <Route path="/ledger" element={<LedgerFinancials />} />
            <Route path="/nodes" element={<AssetNodes />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}