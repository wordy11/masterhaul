"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const CTA = () => {
  return (
    <>
      {/* <!-- ===== Tactical CTA Start ===== --> */}
      <section className="overflow-hidden px-4 py-20 md:px-8 lg:py-25 xl:py-30 2xl:px-0 bg-[#07090C]">
        <div className="mx-auto max-w-c-1390 rounded-sm border border-[#1F262E] bg-[#0D0F12] px-7.5 py-12.5 md:px-12.5 xl:px-17.5 xl:py-16 relative">
          
          {/* Subtle Industrial Technical Line Detail */}
          <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-5 pointer-events-none hidden lg:block">
            <Image
              fill
              src="/images/shape/shape-dotted-dark-02.svg"
              alt="Grid Overlay Texture"
              className="object-cover"
            />
          </div>

          <div className="flex flex-wrap gap-8 md:flex-nowrap md:items-center md:justify-between md:gap-0 relative z-1">
            <motion.div
              variants={{
                hidden: { opacity: 0, x: -20 },
                visible: { opacity: 1, x: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="animate_left md:w-[65%] lg:w-3/5"
            >
              <span className="font-mono text-xs font-bold tracking-[0.15em] text-[#00F0FF] uppercase mb-3 block">
                SYSTEM DEPLOYMENT IMMEDIACY
              </span>
              <h2 className="mb-4 w-11/12 text-2xl font-black font-mono uppercase tracking-tight text-white xl:text-3xl">
                Initialize Secure Freight Manifests
              </h2>
              <p className="font-sans text-sm leading-relaxed text-slate-400 md:w-11/12">
                Provision instant isolated accounts to coordinate encrypted asset routes, intercept overrides, 
                and automated multi-point border declarations instantly.
              </p>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, x: 20 },
                visible: { opacity: 1, x: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="animate_right w-full md:w-auto flex justify-start md:justify-end"
            >
              <div className="flex items-center">
                <a
                  href="/booking"
                  className="inline-flex items-center gap-3 rounded-sm bg-white px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-black hover:bg-[#00F0FF] hover:text-black shadow-lg transition-all duration-200 group"
                >
                  Booking Terminal
                  <svg 
                    width="16" 
                    height="16" 
                    viewBox="0 0 16 16" 
                    fill="none" 
                    xmlns="http://www.w3.org/2000/svg"
                    className="transform transition-transform duration-200 group-hover:translate-x-1"
                  >
                    <path 
                      d="M3.33334 8H12.6667M12.6667 8L8.66668 4M12.6667 8L8.66668 12" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="square" 
                      strokeLinejoin="miter"
                    />
                  </svg>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      {/* <!-- ===== Tactical CTA End ===== --> */}
    </>
  );
};

export default CTA;