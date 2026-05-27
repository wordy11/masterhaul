"use client";

import React, { useState, useEffect } from "react";

export default function MissionControlDiagnostics() {
  // --- TELEMETRY & HIGH-END LOGISTICS STATE ENGINE ---
  const [metrics, setMetrics] = useState({
    orbitalPing: "11ms",
    commsSync: "99.998%",
    escrowValuation: 418902450.00,
    vaultTemp: 21.4,
    massVariance: 0.001,
    cipherAge: 14,
    systemLoad: 3.42,
    
    // Inter-Modal Logistics Pipelines
    landTransportsActive: 14,
    airshipsInFlight: 4,
    tacticalEscortsActive: 8,
    transferBayStatus: "DOCK_READY // PRESSURE_MATCHED",
    
    // Active Mission Vectors
    primaryFlightCorridor: "ATLANTIC_ALPHA_4",
    escrowFlightStatus: "STEADY_GLIDE // ALT_14K_FT",
    escortVesselsArmed: 6,
  });

  useEffect(() => {
    const telemetryInterval = setInterval(() => {
      setMetrics((prev) => {
        const pingNum = Math.floor(9 + Math.random() * 5);
        const syncNum = (99.994 + Math.random() * 0.005).toFixed(3);
        const priceDrift = Math.random() > 0.5 ? (Math.random() * 2450 * (Math.random() > 0.5 ? 1 : -1)) : 0;
        const tempDrift = Number((21.0 + Math.random() * 1.2).toFixed(1));
        const massDrift = Number((0.001 + Math.random() * 0.002).toFixed(3));
        const nextCipher = prev.cipherAge >= 59 ? 0 : prev.cipherAge + 1;
        const loadDrift = Number((2.8 + Math.random() * 1.5).toFixed(2));

        // Simulate multi-modal asset deployment handshakes
        let currentLand = prev.landTransportsActive;
        let currentAir = prev.airshipsInFlight;
        let currentEscorts = prev.tacticalEscortsActive;
        let bayStatus = "DOCK_READY // PRESSURE_MATCHED";

        if (Math.random() > 0.90) {
          currentLand = Math.random() > 0.5 ? 13 : 15;
          currentAir = Math.random() > 0.5 ? 3 : 5;
          currentEscorts = Math.random() > 0.5 ? 7 : 9;
          bayStatus = "TRANSFER_SEQUENCE_ACTIVE // VALVES_LOCKED";
        }

        // Cycle active transcontinental flight paths realistically
        const corridors = ["ATLANTIC_ALPHA_4", "PACIFIC_ECHELON_2", "EURO_TRANSIT_V3", "WEST_AFRICA_HUB_1"];
        const selectedCorridor = Math.random() > 0.95 ? corridors[Math.floor(Math.random() * corridors.length)] : prev.primaryFlightCorridor;

        return {
          orbitalPing: `${pingNum}ms`,
          commsSync: `${syncNum}%`,
          escrowValuation: prev.escrowValuation + priceDrift,
          vaultTemp: tempDrift,
          massVariance: massDrift,
          cipherAge: nextCipher,
          systemLoad: loadDrift,
          landTransportsActive: currentLand,
          airshipsInFlight: currentAir,
          tacticalEscortsActive: currentEscorts,
          transferBayStatus: bayStatus,
          primaryFlightCorridor: selectedCorridor,
          escrowFlightStatus: prev.escrowFlightStatus,
          escortVesselsArmed: prev.escortVesselsArmed,
        };
      });
    }, 1800);

    return () => clearInterval(telemetryInterval);
  }, [metrics.primaryFlightCorridor]);

  const formatCurrency = (num: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
    }).format(num);
  };

  return (
    <div className="bg-[#0D0F12] border-2 border-[#1F262E] p-4 sm:p-6 md:p-10 max-w-7xl mx-auto text-slate-300 font-mono relative overflow-hidden select-none">
      
      {/* Structural Network Watermark */}
      <div className="absolute top-0 right-0 p-3 text-[8px] text-slate-700 tracking-widest pointer-events-none">
        MSTR_INTEL_NODE // MULTI_MODAL_COMMAND_v9.4 // LIVE_FLIGHT_DATA
      </div>

      {/* Header Deck */}
      <div className="mb-8 border-b border-[#1F262E] pb-6">
        <div className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] tracking-widest text-[#00F0FF] font-bold block uppercase">
            // MASTERHAUL SECURE TRANSPORTATION SYSTEM
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
          Tactical Command & Flight Telemetry
        </h1>
        <p className="text-xs text-slate-400 mt-1 max-w-4xl leading-relaxed">
          Real-time interface monitoring automated asset handovers from armored ground networks to sub-orbital air cruisers, backed by defense fleet overwatch vectors.
        </p>
      </div>

      {/* Section 1: Fleet Deployments & Logistics Air Corridors */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-8">
        
        {/* Multi-Modal Fleet Deployment Registry */}
        <div className="lg:col-span-7 bg-[#07090C] border border-slate-800 p-5 relative">
          <div className="absolute top-0 left-0 w-2 h-[2px] bg-[#00F0FF]" />
          <span className="text-[9px] text-slate-500 font-bold block uppercase mb-3">// REINFORCED_FLEET_INVENTORY</span>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
            <div className="border border-slate-900 bg-[#0D0F12] p-3">
              <span className="text-slate-500 text-[9px] block">ARMORED GROUND FLEET</span>
              <span className="text-sm font-bold text-white tabular-nums">{metrics.landTransportsActive} Active Trucks</span>
            </div>
            <div className="border border-slate-900 bg-[#0D0F12] p-3">
              <span className="text-slate-500 text-[9px] block">LOGISTICS AIRSHIPS</span>
              <span className="text-sm font-bold text-white tabular-nums">{metrics.airshipsInFlight} Heavy Cruisers</span>
            </div>
            <div className="border border-slate-900 bg-[#0D0F12] p-3">
              <span className="text-slate-500 text-[9px] block">TACTICAL ESCORT ESCORTS</span>
              <span className="text-sm font-bold text-white tabular-nums">{metrics.tacticalEscortsActive} Fighter Nodes</span>
            </div>
          </div>

          <div className="p-3 bg-slate-950 border border-slate-900 flex justify-between items-center text-xs">
            <span className="text-slate-400">CARGO INDUCTION BAY SYSTEM:</span>
            <span className={`font-bold uppercase text-[11px] ${
              metrics.transferBayStatus.includes("ACTIVE") ? "text-amber-400" : "text-emerald-400"
            }`}>
              {metrics.transferBayStatus}
            </span>
          </div>
        </div>

        {/* Live Flight Path Surveillance Registry */}
        <div className="lg:col-span-5 bg-[#07090C] border border-slate-800 p-5 relative">
          <div className="absolute top-0 left-0 w-2 h-[2px] bg-[#FF2E93]" />
          <span className="text-[9px] text-slate-500 font-bold block uppercase mb-3">// AIRSPACE_CORRIDOR_VERIFICATION</span>
          
          <div className="space-y-3 text-xs">
            <div className="flex justify-between items-center border-b border-slate-900 pb-1.5">
              <span className="text-slate-500">ASSIGNED LOGISTICS ROUTE:</span>
              <span className="text-white font-bold tracking-tight">{metrics.primaryFlightCorridor}</span>
            </div>
            <div className="flex justify-between items-center border-b border-slate-900 pb-1.5">
              <span className="text-slate-500">CRUISER FLIGHT ENVELOPE:</span>
              <span className="text-white font-bold tracking-tight">{metrics.escrowFlightStatus}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500">ESCORT FLEET DEFENSE UNIT:</span>
              <span className="text-emerald-400 font-bold tracking-tight">{metrics.escortVesselsArmed} INTERCEPTORS ATTACHED</span>
            </div>
          </div>
        </div>

      </div>

      {/* Section 2: Rigorously Monitored Safety Boundaries */}
      <div className="bg-[#07090C] border border-slate-800 p-5 sm:p-6 mb-8">
        <div className="mb-4">
          <span className="text-[10px] tracking-widest text-emerald-400 font-bold block uppercase">// CONTAINMENT_FAIL_SAFE_PARAMETERS</span>
          <h2 className="text-base font-bold text-white uppercase">Operational Safety Guardrails</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Systems balance pressure layers, network synchronization ratios, and weight structures across docking bays to sustain a verified, tamper-proof environment.
          </p>
        </div>

        {/* Safety Matrix Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-slate-800 text-slate-500 text-[10px] uppercase tracking-wider">
                <th className="pb-3 pt-2 font-bold">Monitoring Vector</th>
                <th className="pb-3 pt-2 font-bold">[LIVE] Status Feed</th>
                <th className="pb-3 pt-2 font-bold">[SAFE] Nominal Range</th>
                <th className="pb-3 pt-2 font-bold">[CRITICAL] Threshold</th>
                <th className="pb-3 pt-2 font-bold">Automated Protective Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900 text-slate-300 tabular-nums">
              
              <tr className="hover:bg-slate-950/40 transition-colors">
                <td className="py-3.5 font-bold text-white">Cargo Vault Temperature</td>
                <td className="py-3.5 text-emerald-400 font-bold animate-pulse">{metrics.vaultTemp}°C</td>
                <td className="py-3.5 text-slate-400">15°C – 28°C</td>
                <td className="py-3.5 text-red-400">&lt; 10°C or &gt; 35°C</td>
                <td className="py-3.5 text-slate-500 font-sans">Deploys localized fire containment loops; isolates local freight vault chambers.</td>
              </tr>
              
              <tr className="hover:bg-slate-950/40 transition-colors">
                <td className="py-3.5 font-bold text-white">Orbital Link Latency</td>
                <td className="py-3.5 text-emerald-400 font-bold">{metrics.orbitalPing}</td>
                <td className="py-3.5 text-slate-400">&lt; 50ms (Stable)</td>
                <td className="py-3.5 text-red-400">&gt; 250ms or Outage</td>
                <td className="py-3.5 text-slate-500 font-sans">Engages regional inertial dead-reckoning arrays; seals cargo lock boxes.</td>
              </tr>
              
              <tr className="hover:bg-slate-950/40 transition-colors">
                <td className="py-3.5 font-bold text-white">Mass Discrepancy Matrix</td>
                <td className="py-3.5 text-emerald-400 font-bold">+{metrics.massVariance}%</td>
                <td className="py-3.5 text-slate-400">± 0.01% Variance</td>
                <td className="py-3.5 text-red-400">&gt; 0.05% Shift</td>
                <td className="py-3.5 text-slate-500 font-sans">Engages secondary dynamic locking bars; alerts flanking escort fighters.</td>
              </tr>
              
              <tr className="hover:bg-slate-950/40 transition-colors">
                <td className="py-3.5 font-bold text-white">Airship Docking Pressure</td>
                <td className="py-3.5 text-emerald-400 font-bold">1,013 hPa</td>
                <td className="py-3.5 text-slate-400">980 – 1025 hPa</td>
                <td className="py-3.5 text-red-400">&lt; 900 hPa</td>
                <td className="py-3.5 text-slate-500 font-sans">Halts docking port connection systems; vents air-lock equalizing lines.</td>
              </tr>

            </tbody>
          </table>
        </div>
      </div>

      {/* Section 3: Core Signal Layers & Liquid Value Overviews */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-[#07090C] border border-slate-800 p-5">
          <div className="text-slate-500 text-[10px] tracking-wider mb-1 uppercase">ORBITAL MESH STABILITY</div>
          <div className="text-white text-xs font-bold">Satellite Telemetry Sync</div>
          <div className="text-xs text-emerald-400 font-bold mt-2 tracking-wide">[✓] LINK NOMINAL // {metrics.commsSync}</div>
        </div>

        <div className="bg-[#07090C] border border-slate-800 p-5">
          <div className="text-slate-500 text-[10px] tracking-wider mb-1 uppercase">CIPHER SEQUENCE CYCLE</div>
          <div className="text-white text-xs font-bold">Asymmetric Key Frame</div>
          <div className="text-xs text-amber-400 font-bold mt-2 tracking-wide">ROTATED {metrics.cipherAge}s AGO // SHA-256</div>
        </div>

        <div className="bg-[#07090C] border border-slate-800 p-5 flex flex-col justify-between">
          <div>
            <div className="text-slate-500 text-[10px] tracking-wider mb-1 uppercase">ESCROW LIQUID OVERWATCH</div>
            <div className="text-white text-xs font-bold">Active Shielded Valuation</div>
          </div>
          <div className="text-sm font-black text-white mt-2 tabular-nums tracking-tight">
            {formatCurrency(metrics.escrowValuation)} <span className="text-[#00F0FF] text-[10px]">USD</span>
          </div>
        </div>
      </div>

      {/* Dynamic Advisory Status Banner */}
      <div className="bg-emerald-950/10 border border-emerald-900/40 p-4 text-xs text-emerald-400 relative">
        <div className="absolute top-0 right-0 px-2 py-0.5 bg-emerald-950 border-l border-b border-emerald-900/40 font-bold text-[9px]">
          SYS_CONFIRM
        </div>
        <span className="font-bold block uppercase text-[10px] tracking-wider mb-1">
          [SECURE_STATUS] :: TRANSIT INFRASTRUCTURE COMPLIANT
        </span>
        All heavy transport armored routes, air cruiser trajectories, and tactical support fighters conform strictly to target parameters. Inter-modal transfer pipelines are stabilized.
      </div>
      
    </div>
  );
}