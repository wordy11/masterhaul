"use client";

import React, { useState, useEffect } from "react";

interface LogEntry {
  stamp: string;
  layer: string;
  type: string;
  text: string;
}

export default function TelemetryLogsPage() {
  // Live dynamic counter state for current browser session
  const [sessionSeconds, setSessionSeconds] = useState(0);
  const [yearsSinceDowntime, setYearsSinceDowntime] = useState(10);
  const [logs, setLogs] = useState<LogEntry[]>([
    { 
      stamp: "23:09:37", 
      layer: "ROUTE_VALIDATOR", 
      type: "NOMINAL",
      text: "Multi-modal transit corridor sync verified. Asset tracking alignment remains inside green parameters." 
    },
    { 
      stamp: "23:08:12", 
      layer: "NETWORK_SHIELD", 
      type: "SECURE",
      text: "Asymmetric cryptographic key stream cycled across mesh arrays. External validation token refreshed." 
    }
  ]);

  // Effect 1: Real-time dynamic active session clock counter & calendar math
  useEffect(() => {
    const timer = setInterval(() => {
      setSessionSeconds((prev) => prev + 1);
    }, 1000);

    // Dynamically calculate time delta since May 2016 baseline anchor
    const currentYear = new Date().getFullYear();
    const baselineYear = 2016;
    const delta = currentYear - baselineYear;
    setYearsSinceDowntime(delta > 0 ? delta : 10);

    return () => clearInterval(timer);
  }, []);

  // Format utility turning accumulated seconds into standard HH:MM:SS layout
  const formatSessionTime = (totalSeconds: number) => {
    const hrs = Math.floor(totalSeconds / 3600).toString().padStart(2, "0");
    const mins = Math.floor((totalSeconds % 3600) / 60).toString().padStart(2, "0");
    const secs = (totalSeconds % 60).toString().padStart(2, "0");
    return `${hrs}:${mins}:${secs}`;
  };

  // Effect 2: Random public-safe stream message injector
  useEffect(() => {
    const layers = ["ROUTE_VALIDATOR", "NETWORK_SHIELD", "CARGO_INTEGRITY", "OBFUSCATION_ENG", "PERSISTENT_LOG"];
    const types = ["NOMINAL", "SECURE", "INFO"];
    
    const eventsPool = [
      "Dynamic routing matrix refreshed. Signature obfuscation pattern altered successfully.",
      "Airlock pressure equalization complete. Transit container handover clearance acknowledged.",
      "Asymmetric verification signature validated via decentralized node network.",
      "Environmental array check: Storage bay temperatures stabilizing within safety thresholds.",
      "Satellite handoff completed. Cross-border link attenuation margins optimized.",
      "Structural density sensor array scan passed with zero structural mass variance detected.",
      "Hardware token rotation sequence initialized. Client pick-up window active.",
      "Localized telemetry frame compiled, sanitized, and pushed to active client panel."
    ];

    const logInterval = setInterval(() => {
      const now = new Date();
      const timeString = now.toTimeString().split(" ")[0];
      
      const randomLayer = layers[Math.floor(Math.random() * layers.length)];
      const randomType = types[Math.floor(Math.random() * types.length)];
      const randomText = eventsPool[Math.floor(Math.random() * eventsPool.length)];

      const newEntry: LogEntry = {
        stamp: timeString,
        layer: randomLayer,
        type: randomType,
        text: randomText
      };

      setLogs((prevLogs) => {
        const updatedLogs = [newEntry, ...prevLogs];
        return updatedLogs.slice(0, 7);
      });
    }, 3500);

    return () => clearInterval(logInterval);
  }, []);

  return (
    <div className="bg-[#0D0F12] border-2 border-[#1F262E] p-4 sm:p-6 md:p-10 max-w-7xl mx-auto text-slate-300 font-mono relative select-none">
      
      {/* Infrastructure Top Watermark */}
      <div className="absolute top-0 right-0 p-3 text-[8px] text-slate-700 tracking-widest pointer-events-none">
        PUBLIC_ACCESS_NODE // CLIENT_TELEMETRY_FEED // SECURE_CORE_v10
      </div>

      {/* Structural Headers */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <span className="text-[10px] tracking-widest text-[#00F0FF] font-bold block">// PUBLIC_REGISTRY_STREAM</span>
          <h1 className="text-xl font-black text-white uppercase tracking-tight">Transit Status Monitoring</h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <span className="text-[9px] text-slate-500 block">SESSION ACTIVE</span>
            <span className="text-xs font-bold text-white tabular-nums transition-all duration-300">
              {formatSessionTime(sessionSeconds)}
            </span>
          </div>
          <span className="animate-pulse inline-flex items-center gap-1.5 text-[9px] font-black tracking-widest text-emerald-400 bg-emerald-950/30 px-2.5 py-1.5 border border-emerald-900/40 rounded-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> LIVE_FEED_NOMINAL
          </span>
        </div>
      </div>

      {/* Grid Layout: Log Interface + Public Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Public-Safe Stream Reader Block */}
        <div className="lg:col-span-8 bg-black border border-slate-900 p-4 rounded-xs h-[400px] overflow-y-auto space-y-2.5 scrollbar-thin scrollbar-thumb-slate-800">
          <div className="text-[9px] text-slate-500 font-bold uppercase tracking-wider pb-1 border-b border-slate-950">// VERIFIED_EVENT_TIMELINE (LIVE APPEND)</div>
          
          <div className="space-y-2">
            {logs.map((log, idx) => (
              <div key={idx} className="hover:bg-slate-900/30 p-2 border border-transparent hover:border-slate-900/60 transition-all flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-4 font-mono text-[11px] leading-relaxed">
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-slate-600 tabular-nums">[{log.stamp}]</span>
                  <span className={`text-[9px] px-1.5 py-0.5 font-black border tracking-wider rounded-xs ${
                    log.type === "SECURE" ? "bg-emerald-950/40 text-emerald-400 border-emerald-900/30" :
                    log.type === "NOMINAL" ? "bg-blue-950/40 text-blue-400 border-blue-900/30" :
                    "bg-slate-900 text-slate-400 border-slate-800"
                  }`}>
                    {log.type}
                  </span>
                </div>
                <span className="text-[#00F0FF] shrink-0 font-bold tracking-tight">[{log.layer}]</span>
                <span className="text-slate-400 font-sans md:flex-1">{log.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Public-Safe Overview Sidebar with Dynamic Uptime Calculation */}
        <div className="lg:col-span-4 bg-[#07090C] border border-slate-800 p-4 space-y-4 h-[400px] flex flex-col justify-between">
          <div>
            <div className="mb-4">
              <span className="text-[9px] text-slate-500 font-bold block uppercase tracking-wider">// PUBLIC_OVERWATCH_METRICS</span>
              <h3 className="text-xs font-black text-white uppercase mt-0.5">Assurance Vectors</h3>
            </div>

            <div className="space-y-3 font-sans text-xs">
              {/* HISTORICAL INTEGRITY CARD */}
              <div className="bg-emerald-950/5 border border-emerald-900/20 p-2.5 rounded-xs mb-1">
                <span className="font-mono text-[9px] text-emerald-500 block font-bold uppercase tracking-wider">SYSTEM INFRASTRUCTURE UPTIME</span>
                <div className="text-white font-mono font-bold text-sm tracking-tight mt-0.5">99.9999% CONTINUOUS</div>
                <p className="text-slate-400 text-[11px] mt-1">
                  Last recorded core routing fallback or network drop-time occurred: <span className="text-emerald-400 font-bold font-mono">MAY 2016 [{yearsSinceDowntime} YEARS AGO]</span>.
                </p>
              </div>

              <div className="border-b border-slate-900 pb-2">
                <div className="flex justify-between items-center text-slate-400 mb-0.5">
                  <span className="font-mono text-[10px] text-slate-500">CORRIDOR_INTEGRITY</span>
                  <span className="text-emerald-400 font-bold font-mono">ENFORCED</span>
                </div>
                <p className="text-slate-500 text-[11px]">Route deviations are handled natively by telemetry automation.</p>
              </div>

              <div>
                <div className="flex justify-between items-center text-slate-400 mb-0.5">
                  <span className="font-mono text-[10px] text-slate-500">CUSTODIAL_SIGNATURE</span>
                  <span className="text-emerald-400 font-bold font-mono">VERIFIED</span>
                </div>
                <p className="text-slate-500 text-[11px]">Physical access points locked under rolling token requirements.</p>
              </div>
            </div>
          </div>

          <div className="p-2.5 bg-slate-950 border border-slate-900/80 rounded font-mono text-[10px] text-slate-500">
            STREAM RETENTION LAYER: <span className="text-amber-500 font-bold">7 NODES MAX</span>
          </div>
        </div>

      </div>

      {/* Bottom Advisory Safety Shield */}
      <div className="mt-6 bg-slate-950 border border-slate-800 p-4 text-xs text-slate-500 relative">
        <span className="font-bold block uppercase text-[10px] text-slate-600 tracking-wider mb-1">
          // ACCESS_INTEGRITY_NOTICE
        </span>
        To maintain absolute physical security over real-time assets, explicitly granular details like regional coordinate data, tail numbers, system nodes, and transport types are obscured across open-facing validation channels.
      </div>

    </div>
  );
}