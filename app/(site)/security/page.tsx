"use client";

import React, { useState, useEffect } from "react";
// Import your router framework of choice (e.g., Next.js navigation):
// import { useRouter } from "next/navigation";

export default function EscortSecurityPage() {
  // const router = useRouter();
  
  // Simulating live telemetry sync cycles for active transit streams
  const [telemetryTick, setTelemetryTick] = useState(14);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setTelemetryTick((prev) => (prev >= 59 ? 0 : prev + 1));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const defenseMatrices = [
    {
      code: "SEC-TLR // 01",
      tier: "ALPHA",
      name: "Ghost Covert",
      slug: "ghost-covert",
      desc: "Low-profile, non-attributing logistics. Designed for high-value intellectual assets, confidential prototypes, or sensitive hardware where anonymity is your strongest armor. Utilizes regular intermodal road lanes and strategic air links seamlessly blended into standard freight traffic.",
      bulletPoints: [
        "Signature-masked transport vehicles",
        "Decoy routing algorithms",
        "End-to-end encrypted tracking metrics"
      ]
    },
    {
      code: "SEC-TLR // 02",
      tier: "BRAVO",
      name: "Heavy Armored Convoy",
      slug: "heavy-armored",
      desc: "High-visibility tactical protection. Hardened transport frameworks optimized for physical commodities, sensitive hardware layers, and luxury assets requiring active containment. Escalates to strict terrestrial checkpoints and dedicated secure air holds.",
      bulletPoints: [
        "Class III/IV ballistic armor plating",
        "Dual-custody credential handshakes",
        "Active localized geo-fencing"
      ]
    },
    {
      code: "SEC-TLR // 03",
      tier: "STRIKE",
      name: "Sovereign Kinetic",
      slug: "sovereign-kinetic",
      desc: "Maximum defensive interception priority. Complete custodial sovereignty over critical supply pipelines, high-density secure assets, and emergency risk vectors. Features the highest tier of comprehensive multi-modal infrastructure reinforcement.",
      bulletPoints: [
        "Dedicated private tactical escorts",
        "Real-time biometric container locks",
        "Guaranteed priority air/ground staging corridors"
      ]
    }
  ];

  const frameworks = [
    { 
      title: "Intermodal Transport Integration", 
      desc: "All operations smoothly transition between heavy road transport lines and secure air transport links. Security controls scale up progressively depending on the selected tactical protocol level." 
    },
    { 
      title: "Isolated Signal Topologies", 
      desc: "Communications route through decentralized high-orbit satellite mesh arrays utilizing dynamic SHA-256 asymmetric cryptographic frame cycling every 60 seconds." 
    },
    { 
      title: "Dynamic Contingency Routing", 
      desc: "Telemetry systems monitor live route stability factors. If link latency breaks limits or external mass variances trip safeguards, vehicles pivot instantly to offline inertial arrays." 
    }
  ];

  // Pipeline execution linking to the Booking Flow page
  const handleManifestConfiguration = (tierSlug: string) => {
    // If using static standard web redirection anchors:
    window.location.href = `/booking?tier=${tierSlug}`;
    
    // Alternately, if utilizing Next.js App Router optimization rules:
    // router.push(`/booking?tier=${tierSlug}`);
  };

  return (
    <div className="bg-[#0D0F12] border-2 border-[#1F262E] p-4 sm:p-6 md:p-10 max-w-7xl mx-auto text-slate-300 font-mono relative overflow-hidden select-none">
      
      {/* Infrastructure Top Watermark */}
      <div className="absolute top-0 right-0 p-3 text-[8px] text-slate-700 tracking-widest pointer-events-none">
        MSTR_OVERWATCH // SECURITY_ENVELOPE_REGISTRY // LIVE_FEED
      </div>

      {/* Header Deck */}
      <div className="mb-8 border-b border-[#1F262E] pb-6">
        <div className="flex items-center gap-2 mb-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF2E93] animate-pulse" />
          <span className="text-[10px] tracking-widest text-[#FF2E93] font-bold block uppercase">
            // TACTICAL_ARMOR_OVERWATCH_REGISTRY
          </span>
        </div>
        <h1 className="text-2xl font-black text-white uppercase tracking-tight">
          Escort Security Matrix Defenses
        </h1>
        <p className="text-xs text-slate-400 mt-1 max-w-4xl leading-relaxed">
          Operational matrix detailing integrated road and air transit protections. Systems scale from non-attributing covert logistics profiles up to full kinetic sovereign escorts based on asset priority parameters.
        </p>
      </div>

      {/* Main Content Layout Block */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Escort Matrices */}
        <div className="lg:col-span-7 space-y-4">
          <span className="text-[9px] text-slate-500 font-bold block uppercase tracking-wider">// SYSTEM_DEPLOYMENT_LAYERS</span>
          
          {defenseMatrices.map((matrix) => (
            <div key={matrix.code} className="bg-[#07090C] border border-slate-800 p-5 relative overflow-hidden group hover:border-slate-700 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="text-slate-500 font-bold text-xs tracking-wider">{matrix.code}</span>
                    <span className="text-[10px] font-black tracking-widest text-[#00F0FF] bg-[#00F0FF]/5 border border-[#00F0FF]/20 px-2 py-0.5">
                      {matrix.tier}
                    </span>
                  </div>
                  
                  <h4 className="text-white text-base font-black uppercase tracking-wide">{matrix.name}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed font-sans">{matrix.desc}</p>
                  
                  {/* Bullet Points Grid */}
                  <div className="pt-2 border-t border-slate-900/60 space-y-1.5">
                    {matrix.bulletPoints.map((point, index) => (
                      <div key={index} className="flex items-start gap-2 text-xs font-sans text-slate-400">
                        <span className="text-[#FF2E93] font-mono mt-0.5">›</span>
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Configuration Action Area */}
                <div className="text-left sm:text-right sm:border-l sm:border-slate-800 sm:pl-5 shrink-0 min-w-[150px] flex flex-col justify-between self-stretch">
                  <span className="text-[9px] text-slate-500 block font-mono uppercase tracking-tighter">TRANSIT ENGAGEMENT</span>
                  <button 
                    onClick={() => handleManifestConfiguration(matrix.slug)}
                    className="mt-4 sm:mt-0 text-left sm:text-center text-[10px] font-bold text-white uppercase tracking-wider bg-slate-900 border border-slate-800 px-3 py-2 hover:bg-slate-850 hover:border-slate-200 hover:text-black hover:bg-white transition-all duration-200 cursor-pointer rounded"
                  >
                    Configure Manifest
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right Side: Security Architecture Framework Documentation */}
        <div className="lg:col-span-5 bg-[#07090C] border border-slate-800 p-5 relative">
          <div className="absolute top-0 left-0 w-2 h-[2px] bg-[#00F0FF]" />
          
          <div className="mb-4">
            <span className="text-[9px] text-[#00F0FF] font-bold block uppercase tracking-wider">// CORE_SECURITY_FRAMEWORK</span>
            <h3 className="text-xs font-black text-white uppercase mt-0.5">Unified System Safeguards</h3>
          </div>

          <div className="space-y-5 text-xs">
            {frameworks.map((f, i) => (
              <div key={i} className="border-b border-slate-900 pb-4 last:border-b-0 last:pb-0">
                <h5 className="text-white font-bold mb-1 flex items-center gap-2">
                  <span className="text-slate-600 text-[10px]">0{i + 1}.</span>
                  {f.title}
                </h5>
                <p className="text-slate-400 leading-relaxed font-sans">{f.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 p-3 bg-slate-950 border border-slate-900 rounded flex justify-between items-center text-[10px] tabular-nums">
            <span className="text-slate-500">DYNAMIC KEY STREAM ROTATION:</span>
            <span className="text-emerald-400 font-bold">CYCLED {telemetryTick}s AGO</span>
          </div>
        </div>

      </div>

      {/* Bottom Advisory Safety Shield */}
      <div className="mt-6 bg-slate-950 border border-slate-800 p-4 text-xs text-slate-400 relative">
        <span className="font-bold block uppercase text-[10px] text-emerald-400 tracking-wider mb-1">
          // INTERACTION_INTEGRITY_NOTICE
        </span>
        All packages seamlessly deploy across scheduled ground freight vectors and high-altitude air links. Escalating tiers do not alter routing velocity profiles; instead, they step up localized container lock validation rules and passive/active tactical shielding structures.
      </div>

    </div>
  );
}