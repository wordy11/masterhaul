"use client";

import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const Hero = () => {
  const [manifestId, setManifestId] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (manifestId.trim()) {
      router.push(`/tracking?id=${encodeURIComponent(manifestId.trim())}`);
    }
  };

  return (
    <>
      <section className="relative overflow-hidden min-h-[80vh] flex items-center justify-center py-20 md:py-32 xl:py-40 bg-[#07090C]">
        
        {/* Core Hero Background Image Frame - Only 1 Image Here */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero/cargo-plane-sunset.jpg" 
            alt="Advanced High-Security Logistics System Display"
            fill
            priority
            className="object-cover object-center opacity-30 mix-blend-luminosity"
            sizes="100vw"
          />
          {/* Gradient overlay to cleanly fade the image out into the background layout */}
          {/* <div className="absolute inset-0 bg-gradient-to-t from-[#07090C] via-[#07090C]/80 to-[#07090C]" /> */}
        </div>

        {/* Centralized Action Interface */}
        <div className="relative z-10 mx-auto max-w-3xl px-4 text-center">
          <div className="border border-[#1F262E] bg-[#0D0F12]/70 p-6 md:p-12 backdrop-blur-md rounded-sm shadow-2xl">
            
            <h4 className="mb-4 text-xs font-mono font-bold tracking-[0.25em] text-[#00F0FF] uppercase">
              ⚡ SECURE ORBITAL & GROUND FREIGHT LOCK
            </h4>
            
            <h1 className="mb-6 text-3xl sm:text-4xl md:text-5xl font-black text-white font-mono uppercase tracking-tight max-w-2xl mx-auto leading-tight">
              High-Security Logistics for{" "}
              <span className="relative inline-block text-[#00F0FF] before:absolute before:bottom-1 before:left-0 before:-z-1 before:h-2 before:w-full before:bg-[#00F0FF]/10">
                Critical Assets
              </span>
            </h1>
            
            <p className="mb-10 text-slate-400 font-sans text-sm md:text-base leading-relaxed max-w-xl mx-auto">
              End-to-end tactical protection frameworks, heavy armored transport, 
              and non-attributing covert corridors. Engineered specifically for high-value physical 
              commodities, sensitive data hardware, and sovereign risk mitigation pipelines.
            </p>

            {/* Action Node Framework */}
            <div className="max-w-md mx-auto">
              <form onSubmit={handleSubmit}>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <input
                    value={manifestId}
                    onChange={(e) => setManifestId(e.target.value)}
                    type="text"
                    required
                    placeholder="Enter Manifest ID or Tracking Node"
                    className="rounded-sm border border-[#1F262E] bg-[#07090C]/90 px-5 py-3 font-mono text-xs text-white placeholder-slate-600 focus:border-[#00F0FF] focus:outline-hidden transition-all w-full sm:flex-1"
                  />
                  <button
                    type="submit"
                    aria-label="track manifest node"
                    className="w-full sm:w-auto flex items-center justify-center rounded-sm bg-[#00F0FF] text-black px-6 py-3 text-xs font-mono font-black uppercase tracking-wider duration-300 ease-in-out hover:bg-[#00D8E6] shadow-lg shadow-cyan-500/10 cursor-pointer whitespace-nowrap"
                  >
                    Track Package
                  </button>
                </div>
              </form>

              {/* Primary Route Shortcuts */}
              <div className="mt-8 flex flex-wrap gap-3 items-center justify-center font-mono text-[11px]">
                <p className="text-slate-500">
                  Ready to deploy cargo?
                </p>
                <Link 
                  href="/services" 
                  className="text-white hover:text-[#00F0FF] underline underline-offset-4 decoration-[#00F0FF]/40 transition-colors"
                >
                  View Operation Tiers →
                </Link>
                <span className="text-slate-700 hidden sm:inline">|</span>
                <Link 
                  href="/booking" 
                  className="text-white hover:text-[#00F0FF] underline underline-offset-4 decoration-[#00F0FF]/40 transition-colors"
                >
                  Initialize Manifest
                </Link>
              </div>
            </div>

          </div>
        </div>

      </section>
    </>
  );
};

export default Hero;