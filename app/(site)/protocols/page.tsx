"use client";

import React, { useState, useEffect } from "react";

export default function ClearanceProtocolsPage() {
  // Simulating live verification handshakes processing at the terminal gate
  const [gateStatus, setGateStatus] = useState({
    terminalId: "LOS-CORE-04",
    lastSync: "0s ago",
    activeHandshakes: 4,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setGateStatus((prev) => ({
        ...prev,
        lastSync: `${Math.floor(Math.random() * 4)}s ago`,
        activeHandshakes: Math.random() > 0.7 ? Math.floor(3 + Math.random() * 3) : prev.activeHandshakes,
      }));
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const protocols = [
    {
      rule: "PR-840",
      title: "Biometric Escrow Multi-Signoff",
      scope: "Pre-Release Verification",
      requirement: "Dual-key biological verification matching both dispatched route driver token hashes and regional port security clearants.",
      failAction: "Immediate localized lockbox hardware deadlock; triggers terminal isolation alarm."
    },
    {
      rule: "PR-841",
      title: "Asymmetric Ledger Attestation",
      scope: "Cryptographic Handshake",
      requirement: "Execution of SHA-256 dynamic public-key handshakes confirming digital cargo receipt structures match recorded origin coordinates.",
      failAction: "Automated tracking memory purge; invalidates local routing telemetry files."
    },
    {
      rule: "PR-845",
      title: "Transit-to-Vault Drop-Off Overwatch",
      scope: "Secure Stage Handover",
      requirement: "Armored transport vehicle docking into pressurized induction bays. Cargo must be scanned via conveyor arrays straight into secondary secure vault arrays with 360-degree real-time optic telemetry logs.",
      failAction: "Locks terminal induction bay blast doors; isolates ground transport unit under auxiliary shielding."
    },
    {
      rule: "PR-847",
      title: "Consignee Visual Face-Match & Capture",
      scope: "Pick-Up Identification",
      requirement: "Mandatory live stereoscopic camera face-match against encrypted biometric user images stored on file. System logs optical spatial data in real-time to authenticate user features.",
      failAction: "Aborts identity verification loop; freezes local distribution console terminal input lines."
    },
    {
      rule: "PR-848",
      title: "Multi-Document Verification Matrix",
      scope: "Pick-Up Credentials Check",
      requirement: "Physical and digital verification of legal corporate transport credentials, cryptographic authorization tokens, and matching government-issued ID records.",
      failAction: "Flags client profile as high-alert breach attempt; holds asset delivery cycles instantly."
    },
    {
      rule: "PR-849",
      title: "Multi-Spectrum Containment Scan",
      scope: "Post-Flight Perimeter Check",
      requirement: "Automated mass density matrix checking (±0.01% maximum allowable structural variance) and external thermal scans post-docking.",
      failAction: "Halon venting line standby status; holds sub-orbital air cruiser anchor systems."
    },
    {
      rule: "PR-855",
      title: "Inertial Tracker Synchronization",
      scope: "Terrestrial Handover Prep",
      requirement: "Hardware telemetry alignment between vehicle on-board offline navigation frames and airship black-box positioning recorders.",
      failAction: "Restricts cargo induction bay bay-door cycles; triggers immediate transport hold."
    }
  ];

  return (
    <div className="bg-[#0D0F12] border-2 border-[#1F262E] p-4 sm:p-6 md:p-10 max-w-5xl mx-auto text-slate-300 font-mono relative overflow-hidden select-none">
      
      {/* Infrastructure Top Watermark */}
      <div className="absolute top-0 right-0 p-3 text-[8px] text-slate-700 tracking-widest pointer-events-none">
        MSTR_COMPLIANCE // NODE: {gateStatus.terminalId} // SECURE_CLEARANCE_MANIFEST
      </div>

      {/* Header Block */}
      <div className="mb-8 border-b border-[#1F262E] pb-6">
        <div className="flex items-center gap-2 mb-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF2E93] animate-ping" />
          <span className="text-[10px] tracking-widest text-[#FF2E93] font-bold block uppercase">
            // TERMINAL_GATEWAY_COMPLIANCE_PROTOCOL
          </span>
        </div>
        <h1 className="text-2xl font-black text-white uppercase tracking-tight">
          Clearance Protocol Manifest
        </h1>
        <p className="text-xs text-slate-400 mt-1 max-w-3xl leading-relaxed">
          Mandatory sequential validation check-steps required to authorize structural cargo handovers between sub-orbital logistics airships, ground convoys, and final pick-up recipients.
        </p>
      </div>

      {/* Live Terminal Handshake Status Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 bg-[#07090C] border border-slate-900 p-3 mb-6 text-[11px] tabular-nums text-slate-400">
        <div>GATE GATEWAY: <span className="text-white font-bold">{gateStatus.terminalId}</span></div>
        <div>LEDGER ATTENUATION SIGNALS: <span className="text-emerald-400 font-bold">{gateStatus.activeHandshakes} ACTIVE</span></div>
        <div className="sm:text-right">NETWORK SYNC: <span className="text-[#00F0FF]">{gateStatus.lastSync}</span></div>
      </div>

      {/* Protocols Main Manifest Table */}
      <div className="border border-slate-800 bg-[#07090C] divide-y divide-slate-900">
        {protocols.map((p) => (
          <div key={p.rule} className="p-5 sm:p-6 hover:bg-slate-950/40 transition-colors group">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-[#FF2E93] tracking-widest bg-[#FF2E93]/5 border border-[#FF2E93]/20 px-2 py-0.5">
                  {p.rule}
                </span>
                <h3 className="text-sm text-white font-black uppercase tracking-wider">
                  {p.title}
                </h3>
              </div>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest bg-slate-900 px-2 py-0.5 rounded border border-slate-800/60 self-start sm:self-auto">
                {p.scope}
              </span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-xs mt-2 pl-1">
              <div className="md:col-span-7">
                <span className="text-[9px] text-slate-500 block font-bold uppercase tracking-wider mb-1">Mandatory Security Requirement</span>
                <p className="text-slate-300 leading-relaxed font-sans">{p.requirement}</p>
              </div>
              <div className="md:col-span-5 border-l-0 md:border-l border-slate-900 md:pl-4 flex flex-col justify-center">
                <span className="text-[9px] text-red-400/80 block font-bold uppercase tracking-wider mb-1">Automated Safeguard Action</span>
                <p className="text-slate-400 italic font-sans text-[11px]">{p.failAction}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Advisory Safety Shield */}
      <div className="mt-6 bg-slate-950 border border-slate-800 p-4 text-xs text-slate-400 relative">
        <span className="font-bold block uppercase text-[10px] text-emerald-400 tracking-wider mb-1">
          // HANDOVER_SAFETY_GUARDRAIL_COMPLIANCE
        </span>
        By order of operational directives, cargo container bolt seals cannot withdraw until all matrix modules pass their local cryptographic and pick-up recipient checkpoints. Any parameter mismatch drops execution threads instantly into safe containment lockouts.
      </div>

    </div>
  );
}