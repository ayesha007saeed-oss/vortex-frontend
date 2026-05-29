import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client'; // 1. Socket.io Client ko top par import kiya

export default function DashboardMain() {
  // Real-time metrics state (Unchanged)
  const [metrics, setMetrics] = useState({
    orchestratedAgents: 412,
    cloudRelays: 99.98,
    totalVolume: 84192.50
  });

  // Dynamic Chart heights state (Unchanged)
  const [chartBars, setChartBars] = useState([
    { id: 1, cluster: 'Alpha', height: 40 },
    { id: 2, cluster: 'Alpha', height: 55 },
    { id: 3, cluster: 'Alpha', height: 70 },
    { id: 4, cluster: 'Beta', height: 85 },
    { id: 5, cluster: 'Beta', height: 50 },
    { id: 6, cluster: 'Beta', height: 65 },
    { id: 7, cluster: 'Gamma', height: 78 },
    { id: 8, cluster: 'Gamma', height: 45 },
    { id: 9, cluster: 'Gamma', height: 82 },
    { id: 10, cluster: 'Gamma', height: 92 }
  ]);

  // Live Notification Toast Queue (Unchanged)
  const [notifications, setNotifications] = useState([
    { id: 1, message: "Connection Stream: Synchronized with Frankfurt-01 Cluster.", type: "success" }
  ]);

  useEffect(() => {
    // ----------------------------------------------------
    // PRO TOUCH: Socket.io Client Setup (Fixed)
    // ----------------------------------------------------
    const wsUrl = "https://ayesha12740-nexusbid-backend.hf.space"; // Base URL for Socket.io
    let socket = null;
    let fallbackInterval = null;

    try {
      // Native WebSocket ki jagah properly Socket.io initialize kiya with protocols fallback
      socket = io(wsUrl, {
        transports: ["websocket", "polling"]
      });

      // Connection successful hone par toast trigger hoga
      socket.on("connect", () => {
        setNotifications(prev => [
          { id: Date.now(), message: "WebSocket Pipeline: Connected to live Socket.io backend node.", type: "success" },
          ...prev
        ]);
      });

      // Jab backend data emit karega toh yahan catch hoga
      socket.on("dashboardData", (data) => {
        if (data.metrics) setMetrics(data.metrics);
        if (data.chartBars) setChartBars(data.chartBars);
      });

      // Agar connection error aaye toh soft fail handle hoga
      socket.on("connect_error", () => {
        console.log("Socket.io connection error. Switching to dynamic simulation client stream.");
      });

    } catch (e) {
      console.error(e);
    }

    // Fallback automated stream provider (Unchanged)
    fallbackInterval = setInterval(() => {
      // 1. Fluid counter animation adjustments
      setMetrics(prev => ({
        orchestratedAgents: Math.random() > 0.7 ? prev.orchestratedAgents + (Math.random() > 0.5 ? 1 : -1) : prev.orchestratedAgents,
        cloudRelays: parseFloat((99.95 + Math.random() * 0.04).toFixed(2)),
        totalVolume: parseFloat((prev.totalVolume + (Math.random() * 12.50)).toFixed(2))
      }));

      // 2. Animate bar chart values instantly without lag
      setChartBars(prevBars => prevBars.map(bar => {
        if (Math.random() > 0.6) {
          const shift = Math.floor(Math.random() * 15) * (Math.random() > 0.5 ? 1 : -1);
          let newHeight = bar.height + shift;
          if (newHeight > 100) newHeight = 95;
          if (newHeight < 20) newHeight = 25;
          return { ...bar, height: newHeight };
        }
        return bar;
      }));

      // 3. Dynamic Toast dispatcher
      if (Math.random() > 0.85) {
        const traces = [
          "Delta pipeline executed automated load balancing trace.",
          "Valuation algorithm adjust completed successfully.",
          "Telemetry pulse acknowledged by distributed node network.",
          "Inflow matrix optimization packet deployed."
        ];
        const randomMsg = traces[Math.floor(Math.random() * traces.length)];
        setNotifications(prev => [{ id: Date.now(), message: randomMsg, type: "info" }, ...prev.slice(0, 3)]);
      }
    }, 2000);

    // Clean up code on component unmount
    return () => {
      if (socket) socket.disconnect(); // Socket.io disconnect method
      if (fallbackInterval) clearInterval(fallbackInterval);
    };
  }, []);

  return (
    <div className="p-6 md:p-10 relative min-h-screen">
      
      {/* Live Notification Overlay Panel */}
      <div className="fixed top-4 right-4 z-50 space-y-2 max-w-sm w-full pointer-events-none">
        {notifications.map(n => (
          <div key={n.id} className="p-4 rounded-xl bg-slate-950/90 backdrop-blur-md border border-indigo-500/30 text-white shadow-2xl shadow-indigo-500/10 flex items-start space-x-3 text-xs tracking-wide">
            <span className="flex h-2 w-2 mt-1.5 rounded-full bg-indigo-400 animate-ping" />
            <p className="flex-1 font-mono">{n.message}</p>
          </div>
        ))}
      </div>

      {/* Title block */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-slate-800 dark:text-white">Core Nexus</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Global ecosystem overview, agent processing clusters, and node pipelines.</p>
        </div>
        <div className="flex items-center space-x-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[11px] font-mono font-bold text-emerald-500 uppercase tracking-widest">SYSTEM STATE: ONLINE</span>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white dark:bg-slate-900/50 backdrop-blur-xl border border-slate-200/60 dark:border-white/5 rounded-3xl p-6 shadow-sm">
          <p className="text-[10px] font-bold tracking-wider text-slate-400 dark:text-slate-500 uppercase">Orchestrated Agents</p>
          <div className="flex items-baseline space-x-2 mt-2">
            <h2 className="text-4xl font-black text-indigo-600 dark:text-indigo-400 font-mono">{metrics.orchestratedAgents}</h2>
            <span className="text-slate-400 font-bold text-sm">/ 500</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900/50 backdrop-blur-xl border border-slate-200/60 dark:border-white/5 rounded-3xl p-6 shadow-sm">
          <p className="text-[10px] font-bold tracking-wider text-slate-400 dark:text-slate-500 uppercase">Cloud Relays Active</p>
          <h2 className="text-4xl font-black text-emerald-500 font-mono mt-2">{metrics.cloudRelays}%</h2>
        </div>

        <div className="bg-white dark:bg-slate-900/50 backdrop-blur-xl border border-slate-200/60 dark:border-white/5 rounded-3xl p-6 shadow-sm">
          <p className="text-[10px] font-bold tracking-wider text-slate-400 dark:text-slate-500 uppercase">Total Volume Secured</p>
          <h2 className="text-4xl font-black text-slate-800 dark:text-white font-mono mt-2">
            ${metrics.totalVolume.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </h2>
        </div>
      </div>

      {/* Chart System Layout */}
      <div className="bg-white dark:bg-slate-900/40 backdrop-blur-md border border-slate-200/60 dark:border-white/5 rounded-[2rem] p-8 shadow-sm">
        <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-8 tracking-tight">Ecosystem Architecture Throughput</h3>
        <div className="h-64 flex items-end justify-between gap-2 md:gap-4 border-b border-slate-100 dark:border-white/5 pb-2">
          {chartBars.map((bar) => (
            <div key={bar.id} className="flex-1 flex flex-col items-center group relative h-full justify-end">
              <div className="absolute -top-8 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 text-white text-[10px] px-2 py-1 rounded font-mono z-10">
                {bar.height}%
              </div>
              <div 
                style={{ height: `${bar.height}%` }}
                className="w-full bg-gradient-to-t from-indigo-600 to-purple-500 rounded-t-xl transition-all duration-700 ease-out shadow-lg"
              />
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}