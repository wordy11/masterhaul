"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const FunFact = () => {
  return (
    <>
      {/* <!-- ===== Operational Metrics Matrix Start ===== --> */}
      <section className="px-4 py-20 md:px-8 lg:py-22.5 2xl:px-0 bg-[#07090C] border-b border-[#1F262E]">
        <div className="relative z-1 mx-auto max-w-c-1390 rounded-sm border border-[#1F262E] bg-[#0D0F12] py-22.5 xl:py-27.5 overflow-hidden shadow-2xl">
          
          {/* Absolute Background Texture Enhancements */}
          <div className="absolute left-0 top-0 -z-1 h-full w-full opacity-10 mix-blend-screen">
            <Image
              fill
              src="/images/shape/shape-dotted-dark-02.svg"
              alt="Grid Coordinates"
              className="object-cover"
            />
          </div>

          {/* Clean Tech Framing Line Accent */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-linear-to-r from-transparent via-[#00F0FF]/30 to-transparent"></div>

          {/* Heading Text Cluster */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: -10 },
              visible: { opacity: 1, y: 0 },
            }}
            initial="hidden"
            whileInView="visible"
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="animate_top mx-auto mb-12.5 px-4 text-center md:w-4/5 md:px-0 lg:mb-17.5 lg:w-2/3 xl:w-1/2"
          >
            <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#FF2E93] uppercase flex items-center justify-center gap-2 mb-3">
              <span className="inline-block h-1.5 w-1.5 bg-[#FF2E93] rounded-full animate-ping"></span>
              VERIFIED COMPLIANCE & PERFORMANCE
            </span>
            <h2 className="mb-4 text-2xl font-black font-mono uppercase tracking-tight text-white xl:text-3xl">
              Proven Transit Integrity
            </h2>
            <p className="mx-auto lg:w-11/12 font-sans text-sm text-slate-400 leading-relaxed">
              Continuous tracking variables, fortified distribution assets, and rapid territorial clearance protocols 
              ensure secure custody delivery milestones across all global supply networks.
            </p>
          </motion.div>

          {/* Metrics Data Grid */}
          <div className="flex flex-wrap justify-center gap-12 lg:gap-36">
            
            {/* Metric 01 */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: -10 },
                visible: { opacity: 1, y: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="animate_top text-center min-w-[160px]"
            >
              <h3 className="mb-1 font-mono text-4xl font-black text-white xl:text-5xl tracking-tight selection:bg-[#00F0FF]/30">
                $14B+
              </h3>
              <div className="h-[2px] w-8 bg-[#00F0FF] mx-auto mb-3"></div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-slate-400">
                Secured Cargo Value
              </p>
            </motion.div>

            {/* Metric 02 */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: -10 },
                visible: { opacity: 1, y: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="animate_top text-center min-w-[160px]"
            >
              <h3 className="mb-1 font-mono text-4xl font-black text-white xl:text-5xl tracking-tight selection:bg-[#00F0FF]/30">
                99.98%
              </h3>
              <div className="h-[2px] w-8 bg-[#00F0FF] mx-auto mb-3"></div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-slate-400">
                On-Schedule Clearance
              </p>
            </motion.div>

            {/* Metric 03 */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: -10 },
                visible: { opacity: 1, y: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
              className="animate_top text-center min-w-[160px]"
            >
              <h3 className="mb-1 font-mono text-4xl font-black text-white xl:text-5xl tracking-tight selection:bg-[#00F0FF]/30">
                45+
              </h3>
              <div className="h-[2px] w-8 bg-[#00F0FF] mx-auto mb-3"></div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-slate-400">
                Sovereign Port Hubs
              </p>
            </motion.div>

          </div>
        </div>
      </section>
      {/* <!-- ===== Operational Metrics Matrix End ===== --> */}
    </>
  );
};

export default FunFact;