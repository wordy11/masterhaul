"use client";

import React from "react";
import Link from "next/link";

const serviceTiers = [
  {
    id: "alpha",
    code: "SEC-TLR // 01",
    title: "Tier Alpha // Ghost Covert",
    rateWeight: "$185 / KG",
    rateDistance: "$1.50 / KM",
    description: "Low-profile, non-attributing logistics. Designed for high-value intellectual assets, confidential prototypes, or sensitive hardware where anonymity is your strongest armor.",
    features: ["Signature-masked transport vehicles", "Decoy routing algorithms", "End-to-end encrypted tracking metrics"]
  },
  {
    id: "bravo",
    code: "SEC-TLR // 02",
    title: "Tier Bravo // Heavy Armored Convoy",
    rateWeight: "$210 / KG",
    rateDistance: "$3.20 / KM",
    description: "High-visibility tactical protection. Hardened transport frameworks optimized for physical commodities, sensitive hardware layers, and luxury assets requiring active containment.",
    features: ["Class III/IV ballistic armor plating", "Dual-custody credential handshakes", "Active localized geo-fencing"]
  },
  {
    id: "strike",
    code: "SEC-TLR // 03",
    title: "Tier Strike // Sovereign Kinetic",
    rateWeight: "$350 / KG",
    rateDistance: "$8.50 / KM",
    description: "Maximum defensive interception priority. Complete custodial sovereignty over critical supply pipelines, high-density secure assets, and emergency risk vectors.",
    features: ["Dedicated private tactical escorts", "Real-time biometric container locks", "Guaranteed priority air/ground staging corridors"]
  }
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#07090C] text-slate-200 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Page Section Title */}
        <div className="text-center sm:text-left border-b border-[#1F262E] pb-6">
          <span className="text-[10px] font-mono tracking-[0.3em] text-[#00F0FF] uppercase block">
            CORE_OPERATIONS // SECURE TRANSIT
          </span>
          <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight mt-1 font-mono uppercase">
            LOGISTICS OPERATIONS MATRIX
          </h1>
          <p className="text-sm text-slate-500 font-mono mt-2 max-w-2xl">
            Select an operational profile to initialize a dedicated secure routing cargo manifest.
          </p>
        </div>

        {/* Services Grid Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {serviceTiers.map((tier) => (
            <div 
              key={tier.id}
              className="bg-[#0D0F12] border-2 border-[#1F262E] p-6 flex flex-col justify-between relative shadow-2xl transition-all duration-300 hover:border-slate-700 hover:shadow-cyan-950/20"
            >
              <div className="space-y-4">
                {/* Meta System Code Label */}
                <div className="flex justify-between items-center font-mono text-[10px]">
                  <span className="text-slate-600 font-bold">{tier.code}</span>
                  <span className={`px-2 py-0.5 rounded-sm font-bold tracking-wider ${
                    tier.id === "alpha" ? "bg-[#00F0FF]/10 text-[#00F0FF]" : tier.id === "bravo" ? "bg-[#FF2E93]/10 text-[#FF2E93]" : "bg-amber-500/10 text-amber-400"
                  }`}>
                    {tier.id.toUpperCase()}
                  </span>
                </div>

                {/* Service Heading */}
                <div>
                  <h3 className="text-lg font-bold font-mono text-white tracking-tight">
                    {tier.title.split("//")[1]?.trim() || tier.title}
                  </h3>
                  <div className="flex gap-4 font-mono text-[11px] text-slate-400 mt-1 bg-black/40 p-2 border border-slate-900 rounded">
                    <div>Mass: <span className="text-white font-bold">{tier.rateWeight}</span></div>
                    <div>Transit: <span className="text-white font-bold">{tier.rateDistance}</span></div>
                  </div>
                </div>

                {/* Service Copy */}
                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                  {tier.description}
                </p>

                {/* Features Checklist */}
                <ul className="space-y-2 pt-2 border-t border-slate-900 font-mono text-[11px] text-slate-500">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#00F0FF]">›</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Individual Manifest Initialization Action */}
              <div className="pt-6 mt-6 border-t border-slate-900">
                <Link
                  href="/booking"
                  className="w-full block py-2.5 text-center text-xs font-bold font-mono uppercase tracking-widest border border-slate-800 bg-[#13171C] text-slate-300 hover:border-[#00F0FF] hover:bg-[#00F0FF]/10 hover:text-white transition-all rounded-sm"
                >
                  Configure Manifest
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Callout Frame */}
        <div className="bg-[#13171C] border border-slate-800 p-6 flex flex-col sm:flex-row justify-between items-center gap-4 font-mono">
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">// CUSTOM DEFENSIVE REQUIREMENTS</h4>
            <p className="text-[11px] text-slate-500 mt-1">Need a custom mixed-mode configuration or intercontinental multi-hop routes?</p>
          </div>
          <Link
            href="/booking"
            className="px-6 py-3 text-xs font-black uppercase tracking-widest bg-[#00F0FF] text-black hover:bg-[#00D8E6] transition-all rounded-sm whitespace-nowrap shadow-lg shadow-cyan-500/10"
          >
            Open Booking Interface →
          </Link>
        </div>

      </div>
    </div>
  );
}