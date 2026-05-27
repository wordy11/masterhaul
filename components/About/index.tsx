"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const About = () => {
  return (
    <>
      {/* <!-- ===== Section 01: Critical Custody Protocols ===== --> */}
      <section className="overflow-hidden pb-20 lg:pb-25 xl:pb-30 bg-[#07090C] pt-10 border-b border-[#1F262E]">
        <div className="mx-auto max-w-c-1235 px-4 md:px-8 xl:px-0">
          <div className="flex items-center gap-8 lg:gap-32.5">
            
            {/* Left Column: Tactical Visualization Node */}
            <motion.div
              variants={{
                hidden: {
                  opacity: 0,
                  x: -20,
                },
                visible: {
                  opacity: 1,
                  x: 0,
                },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="animate_left relative mx-auto hidden aspect-[588/526.5] md:block md:w-1/2 rounded-sm border border-[#1F262E] bg-[#0D0F12]/40 p-2 backdrop-blur-xs"
            >
              <Image
                src="/images/about/steptodown.com138328.jpg"
                alt="System Logistics Real-time Operations Grid"
                fill
                className="object-cover rounded-sm opacity-80"
              />
            </motion.div>

            {/* Right Column: Operation Profile Description */}
            <motion.div
              variants={{
                hidden: {
                  opacity: 0,
                  x: 20,
                },
                visible: {
                  opacity: 1,
                  x: 0,
                },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="animate_right md:w-1/2"
            >
              <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#00F0FF] uppercase flex items-center gap-2">
                <span className="inline-block h-1.5 w-1.5 bg-[#00F0FF] animate-pulse"></span>
                CRITICAL TRANSIT OPERATIONS
              </span>
              
              <h2 className="relative mb-6 mt-3 text-3xl font-black font-mono uppercase tracking-tight text-white xl:text-hero">
                Uncompromising Custody for{" "}
                <span className="relative inline-block text-[#00F0FF] before:absolute before:bottom-2 before:left-0 before:-z-1 before:h-2 before:w-full before:bg-[#00F0FF]/10">
                  High-Value Cargo
                </span>
              </h2>
              
              <p className="text-slate-400 font-sans text-sm md:text-base leading-relaxed mb-8">
                We mitigate physical vulnerability vector points by executing continuous cryptographic transit 
                tracking, armored fleet infrastructure, and sovereign risk parameters across complex territorial checkpoints.
              </p>

              {/* Technical Capability Rows */}
              <div className="mt-7.5 flex items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm border border-[#1F262E] bg-[#0D0F12] font-mono text-sm font-bold text-[#00F0FF]">
                  01
                </div>
                <div className="w-3/4">
                  <h3 className="mb-1 font-mono text-sm font-bold uppercase text-white tracking-wide">
                    Continuous Route Drift Scanners
                  </h3>
                  <p className="text-slate-400 font-sans text-xs leading-relaxed">
                    Automated trajectory pathing switches distribution lanes instantly if anomaly tracking indicators shift.
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm border border-[#1F262E] bg-[#0D0F12] font-mono text-sm font-bold text-[#00F0FF]">
                  02
                </div>
                <div className="w-3/4">
                  <h3 className="mb-1 font-mono text-sm font-bold uppercase text-white tracking-wide">
                    Sovereign Customs Clearance
                  </h3>
                  <p className="text-slate-400 font-sans text-xs leading-relaxed">
                    Direct integration models provide low-latency transit passes at customs and international control borders.
                  </p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
      {/* <!-- ===== About End ===== --> */}


      {/* <!-- ===== Section 02: Tactical Freight Expansion ===== --> */}
      <section className="bg-[#07090C] py-20 lg:py-25">
        <div className="mx-auto max-w-c-1235 overflow-hidden px-4 md:px-8 2xl:px-0">
          <div className="flex items-center gap-8 lg:gap-32.5">
            
            {/* Left Column: Strategic Network Metrics */}
            <motion.div
              variants={{
                hidden: {
                  opacity: 0,
                  x: -20,
                },
                visible: {
                  opacity: 1,
                  x: 0,
                },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 1, delay: 0.1 }}
              viewport={{ once: true }}
              className="animate_left md:w-1/2"
            >
              <h4 className="font-mono text-xs font-bold tracking-[0.2em] text-[#FF2E93] uppercase">
                GLOBAL RESPONSE NETWORKS
              </h4>
              <h2 className="relative mb-6 mt-3 text-3xl font-black font-mono uppercase tracking-tight text-white xl:text-hero">
                Dynamic Failover Routing & {"   "}
                <span className="relative inline-block text-[#FF2E93] before:absolute before:bottom-2 before:left-0 before:-z-1 before:h-2 before:w-full before:bg-[#FF2E93]/10">
                  Escrow Vaulting
                </span>
              </h2>
              <p className="text-slate-400 font-sans text-sm md:text-base leading-relaxed">
                From specialized maritime containment options to closed sub-radar transport vectors, 
                our operational architecture operates outside standard public delivery grids to eliminate target signatures.
              </p>
              <div>
                <a
                  href="/services"
                  className="group mt-7.5 inline-flex items-center gap-2.5 font-mono text-xs font-bold uppercase tracking-wider text-white hover:text-[#00F0FF] transition-colors"
                >
                  <span className="duration-300 group-hover:pr-2">
                    Review Operational Tiers
                  </span>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="currentColor"
                    className="text-[#00F0FF] transition-transform duration-200 group-hover:translate-x-1"
                  >
                    <path d="M10.4767 6.16701L6.00668 1.69701L7.18501 0.518677L13.6667 7.00034L7.18501 13.482L6.00668 12.3037L10.4767 7.83368H0.333344V6.16701H10.4767Z" />
                  </svg>
                </a>
              </div>
            </motion.div>

            {/* Right Column: Systems Blueprint Image */}
            <motion.div
              variants={{
                hidden: {
                  opacity: 0,
                  x: 20,
                },
                visible: {
                  opacity: 1,
                  x: 0,
                },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 1, delay: 0.1 }}
              viewport={{ once: true }}
              className="animate_right relative mx-auto hidden aspect-[588/526.5] md:block md:w-1/2 rounded-sm border border-[#1F262E] bg-[#0D0F12]/40 p-2 backdrop-blur-xs"
            >
              <Image
                src="/images/about/steptodown.com286175.jpg" // Patched path reference to absolute routing
                alt="Tactical Infrastructure Asset Blueprint"
                className="object-contain p-4 opacity-75"
                fill
              />
            </motion.div>

          </div>
        </div>
      </section>
      {/* <!-- ===== About Two End ===== --> */}
    </>
  );
};

export default About;