"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import SectionHeader from "../Common/SectionHeader";

const Pricing = () => {
  return (
    <>
      {/* <!-- ===== Pricing Table Start ===== --> */}
      <section className="overflow-hidden pb-20 pt-15 lg:pb-25 xl:pb-30 bg-[#07090C]">
        <div className="mx-auto max-w-c-1315 px-4 md:px-8 xl:px-0">
          {/* <!-- Section Title Start --> */}
          <div className="animate_top mx-auto text-center">
            <SectionHeader
              headerInfo={{
                title: `PRICING TIERS`,
                subtitle: `Logistics Operations Matrix`,
                description: `Select an operational profile to initialize a dedicated secure routing cargo manifest based on your physical asset weight and total transit distance.`,
              }}
            />
          </div>
          {/* <!-- Section Title End --> */}
        </div>

        <div className="relative mx-auto mt-15 max-w-[1207px] px-4 md:px-8 xl:mt-20 xl:px-0">
          <div className="absolute -bottom-15 -z-1 h-full w-full opacity-10">
            <Image
              fill
              src="./images/shape/shape-dotted-light.svg"
              alt="Dotted structural grid accent"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-7.5 lg:flex-nowrap xl:gap-12.5">
            
            {/* <!-- Tier 1: Alpha // Ghost Covert --> */}
            <div className="animate_top group relative w-full rounded-sm border border-[#1F262E] bg-[#0D0F12] p-7.5 shadow-2xl md:w-[45%] lg:w-1/3 xl:p-12.5 transition-all duration-300 hover:border-slate-700">
              <div className="flex justify-between items-center font-mono text-[10px] mb-4">
                <span className="text-slate-600 font-bold">SEC-TLR // 01</span>
                <span className="px-2 py-0.5 rounded-sm font-bold tracking-wider bg-[#00F0FF]/10 text-[#00F0FF]">
                  ALPHA
                </span>
              </div>

              <h3 className="mb-2 font-mono text-xl font-bold text-white tracking-tight">
                Ghost Covert
              </h3>
              
              <div className="flex gap-4 font-mono text-[11px] text-slate-400 mb-6 bg-black/40 p-2 border border-slate-900 rounded">
                <div>Mass: <span className="text-white font-bold">$185 / KG</span></div>
                <div>Transit: <span className="text-white font-bold">$1.50 / KM</span></div>
              </div>

              <p className="font-sans text-xs text-slate-400 leading-relaxed min-h-[60px]">
                Low-profile, non-attributing logistics. Designed for high-value intellectual assets, confidential prototypes, or sensitive hardware where anonymity is your strongest armor.
              </p>

              <div className="mt-9 border-t border-slate-900 pb-12.5 pt-9">
                <ul className="font-mono text-[11px] text-slate-500 space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-[#00F0FF]">›</span>
                    <span>Signature-masked transport vehicles</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#00F0FF]">›</span>
                    <span>Decoy routing algorithms</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#00F0FF]">›</span>
                    <span>End-to-end encrypted tracking metrics</span>
                  </li>
                </ul>
              </div>

              <Link
                href="/services"
                className="w-full block py-2.5 text-center text-xs font-bold font-mono uppercase tracking-widest border border-slate-800 bg-[#13171C] text-slate-300 hover:border-[#00F0FF] hover:bg-[#00F0FF]/10 hover:text-white transition-all rounded-sm"
              >
                Configure Manifest
              </Link>
            </div>

            {/* <!-- Tier 2: Bravo // Heavy Armored Convoy --> */}
            <div className="animate_top group relative w-full rounded-sm border border-[#1F262E] bg-[#0D0F12] p-7.5 shadow-2xl md:w-[45%] lg:w-1/3 xl:p-12.5 transition-all duration-300 hover:border-slate-700">
              <div className="flex justify-between items-center font-mono text-[10px] mb-4">
                <span className="text-slate-600 font-bold">SEC-TLR // 02</span>
                <span className="px-2 py-0.5 rounded-sm font-bold tracking-wider bg-[#FF2E93]/10 text-[#FF2E93]">
                  BRAVO
                </span>
              </div>

              <h3 className="mb-2 font-mono text-xl font-bold text-white tracking-tight">
                Heavy Armored Convoy
              </h3>
              
              <div className="flex gap-4 font-mono text-[11px] text-slate-400 mb-6 bg-black/40 p-2 border border-slate-900 rounded">
                <div>Mass: <span className="text-white font-bold">$210 / KG</span></div>
                <div>Transit: <span className="text-white font-bold">$3.20 / KM</span></div>
              </div>

              <p className="font-sans text-xs text-slate-400 leading-relaxed min-h-[60px]">
                High-visibility tactical protection. Hardened transport frameworks optimized for physical commodities, sensitive hardware layers, and luxury assets requiring active containment.
              </p>

              <div className="mt-9 border-t border-slate-900 pb-12.5 pt-9">
                <ul className="font-mono text-[11px] text-slate-500 space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-[#FF2E93]">›</span>
                    <span>Class III/IV ballistic armor plating</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#FF2E93]">›</span>
                    <span>Dual-custody credential handshakes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#FF2E93]">›</span>
                    <span>Active localized geo-fencing</span>
                  </li>
                </ul>
              </div>

              <Link
                href="/services"
                className="w-full block py-2.5 text-center text-xs font-bold font-mono uppercase tracking-widest border border-slate-800 bg-[#13171C] text-slate-300 hover:border-[#FF2E93] hover:bg-[#FF2E93]/10 hover:text-white transition-all rounded-sm"
              >
                Configure Manifest
              </Link>
            </div>

            {/* <!-- Tier 3: Strike // Sovereign Kinetic --> */}
            <div className="animate_top group relative w-full rounded-sm border border-[#1F262E] bg-[#0D0F12] p-7.5 shadow-2xl md:w-[45%] lg:w-1/3 xl:p-12.5 transition-all duration-300 hover:border-slate-700">
              <div className="flex justify-between items-center font-mono text-[10px] mb-4">
                <span className="text-slate-600 font-bold">SEC-TLR // 03</span>
                <span className="px-2 py-0.5 rounded-sm font-bold tracking-wider bg-amber-500/10 text-amber-400">
                  STRIKE
                </span>
              </div>

              <h3 className="mb-2 font-mono text-xl font-bold text-white tracking-tight">
                Sovereign Kinetic
              </h3>
              
              <div className="flex gap-4 font-mono text-[11px] text-slate-400 mb-6 bg-black/40 p-2 border border-slate-900 rounded">
                <div>Mass: <span className="text-white font-bold">$350 / KG</span></div>
                <div>Transit: <span className="text-white font-bold">$8.50 / KM</span></div>
              </div>

              <p className="font-sans text-xs text-slate-400 leading-relaxed min-h-[60px]">
                Maximum defensive interception priority. Complete custodial sovereignty over critical supply pipelines, high-density secure assets, and emergency risk vectors.
              </p>

              <div className="mt-9 border-t border-slate-900 pb-12.5 pt-9">
                <ul className="font-mono text-[11px] text-slate-500 space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-amber-400">›</span>
                    <span>Dedicated private tactical escorts</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-amber-400">›</span>
                    <span>Real-time biometric container locks</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-amber-400">›</span>
                    <span>Guaranteed priority air/ground staging corridors</span>
                  </li>
                </ul>
              </div>

              <Link
                href="/services"
                className="w-full block py-2.5 text-center text-xs font-bold font-mono uppercase tracking-widest border border-slate-800 bg-[#13171C] text-slate-300 hover:border-amber-400 hover:bg-amber-400/10 hover:text-white transition-all rounded-sm"
              >
                Configure Manifest
              </Link>
            </div>

          </div>
        </div>
      </section>
      {/* <!-- ===== Pricing Table End ===== --> */}
    </>
  );
};

export default Pricing;