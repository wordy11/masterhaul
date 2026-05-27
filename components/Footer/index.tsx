"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#1F262E] bg-[#07090C] text-slate-400 font-mono text-xs">
      <div className="mx-auto max-w-7xl px-4 md:px-10 py-16 lg:py-20">
        
        {/* --- Upper Telemetry Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 items-start pb-16 border-b border-[#13171C]">
          
          {/* Column 1: Core Node Metadata */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="lg:col-span-4 space-y-6"
          >
            <a href="/" className="inline-block relative">
              <Image
                width={120}
                height={40}
                src="/images/logo/logo-dark.svg"
                alt="Master Haul Operational Logo"
                className="opacity-90 tracking-widest"
              />
            </a>
            
            <p className="text-slate-500 leading-relaxed max-w-xs text-[11px]">
              Autonomous sovereign payload distribution pipelines operating across containerized continent array nodes.
            </p>

            <div className="space-y-1">
              <span className="text-[9px] uppercase tracking-widest text-[#00F0FF] font-bold block">
                // SYSTEM_COMM_VECTOR
              </span>
              <a
                href="mailto:ops@masterhaul.io"
                className="text-white hover:text-[#00F0FF] transition-colors text-[13px] font-bold tracking-tight block"
              >
                ops@masterhaul.io
              </a>
            </div>
          </motion.div>

          {/* Column 2: Operational Matrix Arrays */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-6">
            
            {/* Sub-Array: Routing Links */}
            <div className="space-y-4">
              <h4 className="text-[10px] text-white font-bold tracking-widest uppercase text-slate-300">
                [01] // ROUTING_LINKS
              </h4>
              <ul className="space-y-2.5 text-[11px]">
                <li><a href="/dashboard" className="hover:text-[#00F0FF] transition-colors block">:: Dashboard</a></li>
                <li><a href="/booking" className="hover:text-[#00F0FF] transition-colors block">:: Manifest Compiler</a></li>
                <li><a href="/security" className="hover:text-[#00F0FF] transition-colors block">:: Escort Security</a></li>
              </ul>
            </div>

            {/* Sub-Array: Node Support */}
            <div className="space-y-4">
              <h4 className="text-[10px] text-white font-bold tracking-widest uppercase text-slate-300">
                [02] // INFRASTRUCTURE
              </h4>
              <ul className="space-y-2.5 text-[11px]">
                <li><a href="/hubs" className="hover:text-[#FF2E93] transition-colors block">:: Active Hub Registry</a></li>
                <li><a href="/protocols" className="hover:text-[#FF2E93] transition-colors block">:: Clearance Protocols</a></li>
                <li><a href="/telemetry" className="hover:text-[#FF2E93] transition-colors block">:: Telemetry Logs</a></li>
                <li><a href="/diagnostics" className="hover:text-[#FF2E93] transition-colors block">:: System Diagnostics</a></li>
              </ul>
            </div>
          </div>

          {/* Column 3: Ingestion Stream Form */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:col-span-3 space-y-4"
          >
            <h4 className="text-[10px] text-[#00F0FF] font-bold tracking-widest uppercase">
              [03] // BROADCAST_INGESTION
            </h4>
            <p className="text-[11px] text-slate-500 leading-normal">
              Establish downstream hook for real-time fleet configuration and protocol overrides.
            </p>

            <form onSubmit={(e) => e.preventDefault()} className="relative">
              <input
                type="email"
                required
                placeholder="SECURE_EMAIL_ADDRESS"
                className="w-full bg-[#0D0F12] border border-slate-800 rounded px-4 py-2.5 text-[11px] placeholder-slate-600 text-slate-200 focus:border-[#00F0FF] focus:outline-hidden font-mono transition-all"
              />
              <button
                type="submit"
                aria-label="Subscribe to payload updates"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-[#00F0FF] transition-colors cursor-pointer"
              >
                <svg
                  className="fill-current"
                  width="14"
                  height="14"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M3.1175 1.17318L18.5025 9.63484C18.6602 9.78786 18.7182 9.99984 18.7182 9.99984C18.7182 9.99984 18.6602 10.2118 18.5025 10.3648L3.1175 18.8265C2.98262 18.8792 2.91023 18.8781 2.91023 18.8781L4.16667 10.8332V16.3473L15.7083 9.99984L4.16667 3.65234V9.16651H8.33333V10.8332H4.16667Z" />
                </svg>
              </button>
            </form>
          </motion.div>

        </div>

        {/* --- Lower Registry Ledger Row --- */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 text-[10px] text-slate-600">
          
          <div className="flex flex-wrap items-center gap-6">
            <span className="text-slate-500 font-bold border border-slate-900 bg-[#0A0D11] px-2 py-0.5 rounded">
              STATUS: SYSTEM_NOMINAL
            </span>
            <ul className="flex items-center gap-6 text-[11px]">
              <li><a href="#" className="hover:text-slate-400 transition-colors">// Privacy Policy</a></li>
              <li><a href="#" className="hover:text-slate-400 transition-colors">// Cryptographic Terms</a></li>
              <li><a href="#" className="hover:text-slate-400 transition-colors">// Node Matrix</a></li>
            </ul>
          </div>

          <div>
            <p className="tracking-tight">
              &copy; {currentYear} MASTER_HAUL // ORBITAL LOGISTICS BLOCK. ALL RIGHTS SECURED.
            </p>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;